import { excelcareFlow } from "../excelcare.flow.js";
import { transitionConversation } from "../engine/workflowEngine.js";
import { normalizeWhatsAppPhone } from "../services/workflow.service.js";
import { whatsappConfig } from "../whatsapp.config.js";
import { HttpError } from "./http.js";

export function createWorkflowController(services, http) {
  const { repository, workflowService } = services;
  const {
    asyncHandler,
    paginate,
    requireObjectBody,
    requireString,
    success,
  } = http;
  const previewSessions = new Map();
  const PREVIEW_SESSION_TTL_MS = 2 * 60 * 60 * 1000;

  const previewProcess = (req, res) => {
    requireObjectBody(req.body);
    const sessionId = requireString(req.body.sessionId, "sessionId");
    const message = requireString(req.body.message, "message");
    if (!/^CHAT-[a-f0-9-]{8,64}$/i.test(sessionId) || message.length > 1000) {
      throw new HttpError(400, "INVALID_REQUEST", "Invalid preview session or message");
    }
    const now = Date.now();
    for (const [key, session] of previewSessions) if (now - session.touchedAt > PREVIEW_SESSION_TTL_MS) previewSessions.delete(key);
    const stored = previewSessions.get(sessionId);
    const current = stored?.state || {
      id: sessionId, phone: sessionId, state: "NEW", context: {}, status: "ACTIVE",
      consentStatus: "PENDING", followUpEligible: false, followUpUsed: false,
      handedOver: false, lastPatientMessageAt: null,
    };
    const result = transitionConversation(current, message, {
      emergencyNumber: process.env.EXCELCARE_VERIFIED_EMERGENCY_NUMBER,
      directionsUrl: process.env.EXCELCARE_VERIFIED_EMERGENCY_DIRECTIONS_URL,
    });
    previewSessions.delete(sessionId);
    previewSessions.set(sessionId, { state: result.state, touchedAt: now });
    while (previewSessions.size > 5000) previewSessions.delete(previewSessions.keys().next().value);
    success(res, { ...result, mode: "mock", conversationId: sessionId });
  };

  const previewReset = (req, res) => {
    previewSessions.delete(req.params.sessionId);
    success(res, { reset: true, mode: "mock" }, "Preview session reset");
  };

  const health = (_req, res) => {
    repository.database.prepare("SELECT 1").get();
    return success(res, {
      backend: "healthy",
      database: "healthy",
      mode: whatsappConfig.mockMode ? "mock" : "provider-send-disabled",
    });
  };

  const incomingWebhook = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const result = await workflowService.handleIncomingWebhook(req.body);
    success(
      res,
      { accepted: true, duplicate: Boolean(result.duplicate) },
      "Webhook accepted",
      202
    );
  });

  const statusWebhook = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    success(res, workflowService.handleStatusWebhook(req.body), "Status event processed");
  });

  const processWorkflow = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const result = await workflowService.processIncoming({
      phone: requireString(req.body.phone, "phone"),
      text: requireString(req.body.message, "message"),
      name: typeof req.body.name === "string" ? req.body.name : null,
      providerMessageId:
        typeof req.body.providerMessageId === "string"
          ? req.body.providerMessageId
          : null,
    });
    success(res, result);
  });

  const processMenuSelection = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const result = await workflowService.processIncoming({
      phone: requireString(req.body.phone, "phone"),
      text: requireString(req.body.selection, "selection"),
    });
    success(res, result);
  });

  const menu = (_req, res) => success(res, excelcareFlow.mainMenu);

  const createConversation = (req, res) => {
    requireObjectBody(req.body);
    const phone = normalizeWhatsAppPhone(requireString(req.body.phone, "phone"));
    const existing = repository.getActiveConversationByPhone(phone);
    const conversation = repository.findOrCreateConversation(
      phone,
      typeof req.body.name === "string" ? req.body.name : null
    );
    return success(
      res,
      conversation,
      existing ? "Conversation available" : "Conversation created",
      existing ? 200 : 201
    );
  };

  const listConversations = (req, res) =>
    success(res, repository.listConversations(paginate(req.query)));

  const getConversation = (req, res) => {
    const conversation = repository.getConversation(req.params.id);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    return success(res, {
      conversation,
      handover: repository.getOpenHandover(conversation.id) || null,
      followUp: repository.getFollowUp(conversation.id) || null,
      consentHistory: repository.listConsentHistory(conversation.id),
    });
  };

  const conversationHistory = (req, res) => {
    if (!repository.getConversation(req.params.id)) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    return success(res, {
      messages: repository.listMessages(req.params.id, paginate(req.query)),
      workflow: repository.listWorkflowLogs(req.params.id),
    });
  };

  const updateConversation = (req, res) => {
    requireObjectBody(req.body);
    const allowedStates = new Set([
      "NEW", "WELCOME", "CONSENT", "MAIN_MENU", "APPOINTMENT",
      "SPECIALITIES", "HOSPITAL_SERVICES", "DIAGNOSTICS",
      "HOME_SERVICES", "SECOND_OPINION", "LOCATION", "RECEPTION",
      "EMERGENCY", "HANDED_OVER", "CLOSED",
    ]);
    const state = requireString(req.body.state, "state").toUpperCase();
    if (!allowedStates.has(state)) {
      throw new HttpError(400, "INVALID_REQUEST", "Invalid workflow state");
    }
    const conversation = repository.getConversation(req.params.id);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    const updated = repository.updateConversation(conversation.id, {
      state,
      handed_over: state === "HANDED_OVER" || state === "EMERGENCY",
      follow_up_eligible: false,
    });
    repository.logWorkflow(conversation.id, "ADMIN_STATE_UPDATE", conversation.state, state);
    return success(res, updated);
  };

  const closeConversation = (req, res) => {
    const conversation = repository.getConversation(req.params.id);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    repository.cancelFollowUp(conversation.id, "CONVERSATION_CLOSED");
    return success(
      res,
      repository.updateConversation(conversation.id, {
        state: "CLOSED",
        status: "CLOSED",
        follow_up_eligible: false,
      }),
      "Conversation closed"
    );
  };

  const resetWorkflow = (req, res) => {
    const conversation = repository.getConversation(req.params.id);
    if (!conversation) {
      throw new HttpError(404, "CONVERSATION_NOT_FOUND", "Conversation not found");
    }
    if (conversation.handed_over) {
      throw new HttpError(409, "WORKFLOW_ERROR", "Release handover before resuming automation");
    }
    repository.cancelFollowUp(conversation.id, "WORKFLOW_RESET");
    const updated = repository.updateConversation(conversation.id, {
      state: "MAIN_MENU",
      context: {},
      status: "ACTIVE",
      follow_up_eligible: false,
    });
    repository.logWorkflow(conversation.id, "WORKFLOW_RESET", conversation.state, "MAIN_MENU");
    return success(res, updated);
  };

  return {
    previewProcess,
    previewReset,
    health,
    incomingWebhook,
    statusWebhook,
    processWorkflow,
    processMenuSelection,
    menu,
    createConversation,
    listConversations,
    getConversation,
    conversationHistory,
    updateConversation,
    closeConversation,
    resetWorkflow,
  };
}
