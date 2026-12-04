import { normalizeWhatsAppPhone } from "../services/workflow.service.js";
import { getVerifiedHospitalKnowledge } from "../services/hospital-knowledge.service.js";
import { HttpError } from "./http.js";

export function createOperationsController(services, http) {
  const { repository, followUpScheduler, workflowService, messagingService } = services;
  const {
    asyncHandler,
    requireObjectBody,
    requireString,
    success,
  } = http;

  const listFollowUps = (req, res) =>
    success(res, repository.listFollowUps(req.query.status || null, 100));

  const listStaffAlerts = (req, res) =>
    success(res, repository.listStaffAlerts(req.query.status || null, 100));

  const getFollowUp = (req, res) => {
    const followUp = repository.getFollowUp(req.params.conversationId);
    if (!followUp) {
      throw new HttpError(404, "FOLLOWUP_NOT_FOUND", "Follow-up not found");
    }
    return success(res, followUp);
  };

  const enrollFollowUp = (req, res) => {
    requireObjectBody(req.body);
    const conversationId = requireString(req.body.conversationId, "conversationId");
    const conversation = repository.getConversation(conversationId);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    if (
      conversation.consent_status !== "YES" ||
      conversation.handed_over ||
      conversation.follow_up_used ||
      !conversation.follow_up_eligible
    ) {
      throw new HttpError(409, "WORKFLOW_ERROR", "Conversation is not eligible for follow-up");
    }
    followUpScheduler.schedule(conversation);
    return success(
      res,
      repository.getFollowUp(conversationId),
      "Follow-up scheduled",
      201
    );
  };

  const cancelFollowUp = (req, res) => {
    requireObjectBody(req.body);
    const conversationId = requireString(req.body.conversationId, "conversationId");
    if (!repository.getConversation(conversationId)) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    repository.cancelFollowUp(
      conversationId,
      typeof req.body.reason === "string" ? req.body.reason : "ADMIN_CANCELLED"
    );
    return success(res, repository.getFollowUp(conversationId), "Follow-up cancelled");
  };

  const processFollowUps = asyncHandler(async (_req, res) =>
    success(res, await followUpScheduler.processDue(), "Follow-ups processed")
  );

  const createHandover = (req, res) => {
    requireObjectBody(req.body);
    const conversationId = requireString(req.body.conversationId, "conversationId");
    const reason = requireString(req.body.reason, "reason").slice(0, 500);
    const conversation = repository.getConversation(conversationId);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    const handover = repository.createHandover(conversationId, reason);
    repository.cancelFollowUp(conversationId, "RECEPTION_HANDOVER");
    repository.updateConversation(conversationId, {
      state: "HANDED_OVER",
      handed_over: true,
      follow_up_eligible: false,
    });
    console.info("WhatsApp reception handover recorded", {
      conversationId,
      handoverId: handover.id,
    });
    return success(res, handover, "Handover created", 201);
  };

  const listHandovers = (req, res) =>
    success(res, repository.listHandovers(req.query.status || null, 100));

  const listReceptionOutbox = (_req, res) =>
    success(res, repository.listReceptionOutbox(100));

  const getHandover = (req, res) => {
    const handover = repository.getHandover(req.params.id);
    if (!handover) {
      throw new HttpError(404, "HANDOVER_NOT_FOUND", "Handover not found");
    }
    return success(res, handover);
  };

  const updateHandover = (req, res) => {
    requireObjectBody(req.body);
    const status = requireString(req.body.status, "status").toUpperCase();
    const validStatuses = new Set([
      "PENDING", "ASSIGNED", "IN_PROGRESS", "RESOLVED", "RELEASED", "CANCELLED",
    ]);
    if (!validStatuses.has(status)) {
      throw new HttpError(400, "INVALID_REQUEST", "Invalid handover status");
    }
    const current = repository.getHandover(req.params.id);
    if (!current) {
      throw new HttpError(404, "HANDOVER_NOT_FOUND", "Handover not found");
    }
    const updated = repository.updateHandover(
      req.params.id,
      status,
      typeof req.body.assignedStaff === "string" ? req.body.assignedStaff : null
    );
    if (status === "RELEASED") {
      repository.updateConversation(current.conversation_id, {
        state: "MAIN_MENU",
        handed_over: false,
        status: "ACTIVE",
      });
    } else if (status === "RESOLVED" || status === "CANCELLED") {
      repository.cancelFollowUp(current.conversation_id, "HANDOVER_RESOLVED");
      repository.updateConversation(current.conversation_id, {
        state: "CLOSED",
        status: "CLOSED",
        follow_up_eligible: false,
      });
    }
    return success(res, updated);
  };

  const releaseHandover = (req, res) => {
    const current = repository.getHandover(req.params.id);
    if (!current) {
      throw new HttpError(404, "HANDOVER_NOT_FOUND", "Handover not found");
    }
    const updated = repository.updateHandover(req.params.id, "RELEASED");
    repository.updateConversation(current.conversation_id, {
      state: "MAIN_MENU",
      handed_over: false,
      status: "ACTIVE",
    });
    return success(res, updated, "Conversation released to automation");
  };

  const replyToHandover = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const text = requireString(req.body.message, "message");
    if (text.length > 4096) {
      throw new HttpError(400, "INVALID_REQUEST", "message must be at most 4096 characters");
    }
    const handover = repository.getHandover(req.params.id);
    if (!handover) {
      throw new HttpError(404, "HANDOVER_NOT_FOUND", "Handover not found");
    }
    if (!["PENDING", "ASSIGNED", "IN_PROGRESS"].includes(handover.status)) {
      throw new HttpError(409, "HANDOVER_CLOSED", "This handover is no longer active");
    }
    const conversation = repository.getConversation(handover.conversation_id);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }

    const staffId = typeof req.body.staffId === "string" ? req.body.staffId.trim().slice(0, 100) : null;
    repository.updateHandover(req.params.id, "IN_PROGRESS", staffId || null);
    const delivery = await messagingService.sendText(conversation, text, { purpose: "reception" });
    if (delivery.status === "FAILED") {
      throw new HttpError(502, "MESSAGE_SEND_FAILED", "Reception reply could not be sent");
    }
    repository.logWorkflow(conversation.id, "RECEPTION_REPLY_RECORDED", conversation.state, conversation.state, {
      handoverId: handover.id,
      mocked: Boolean(delivery.mocked),
    });
    return success(
      res,
      { handover: repository.getHandover(req.params.id), delivery },
      delivery.mocked ? "Reception reply recorded locally; nothing was sent" : "Reception reply accepted by the provider"
    );
  });

  const triggerEmergency = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const conversationId = requireString(req.body.conversationId, "conversationId");
    const conversation = repository.getConversation(conversationId);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    const workflow = await workflowService.processIncoming({
      phone: normalizeWhatsAppPhone(conversation.phone),
      text: "Emergency assistance requested",
    });
    return success(res, workflow, "Emergency workflow triggered");
  });

  const emergencyInfo = (_req, res) => {
    const records = getVerifiedHospitalKnowledge();
    const phoneNumber =
      records.find(
        (record) =>
          record.id === "emergency-phone" &&
          record.category === "contact"
      )?.description || null;
    const directionsUrl =
      records.find((record) => record.id === "emergency-directions")?.url ||
      null;
    return success(res, {
      phoneNumber,
      directionsUrl,
      verified: Boolean(phoneNumber),
    });
  };

  const updateBookingStatus = (req, res) => {
    requireObjectBody(req.body);
    const conversationId = requireString(req.body.conversationId, "conversationId");
    const status = requireString(req.body.status, "status").toUpperCase();
    const valid = new Set(["VERIFICATION_PENDING", "REQUEST_SUBMITTED", "APPOINTMENT_CONFIRMED"]);
    if (!valid.has(status)) throw new HttpError(400, "INVALID_REQUEST", "Invalid booking status");
    const conversation = repository.getConversation(conversationId);
    if (!conversation) throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    repository.cancelFollowUp(conversationId, "BOOKING_STATUS_UPDATED");
    const updated = repository.updateConversation(conversationId, {
      booking_status: status,
      ...(status !== "VERIFICATION_PENDING" ? { status: "CLOSED", state: "CLOSED", follow_up_eligible: false } : {}),
    });
    repository.logWorkflow(conversationId, "BOOKING_STATUS_UPDATED", conversation.state, updated.state, { status });
    return success(res, updated, "Booking status updated");
  };

  return {
    listFollowUps,
    listStaffAlerts,
    getFollowUp,
    enrollFollowUp,
    cancelFollowUp,
    processFollowUps,
    createHandover,
    listHandovers,
    listReceptionOutbox,
    getHandover,
    updateHandover,
    releaseHandover,
    replyToHandover,
    triggerEmergency,
    emergencyInfo,
    updateBookingStatus,
  };
}
