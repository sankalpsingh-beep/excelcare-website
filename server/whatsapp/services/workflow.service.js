import { createHash } from "node:crypto";
import { transitionConversation } from "../engine/workflowEngine.js";

const qualifyingStates = new Set([
  "APPOINTMENT",
  "SPECIALITIES",
  "HOSPITAL_SERVICES",
  "DIAGNOSTICS",
  "HOME_SERVICES",
  "SECOND_OPINION",
  "LOCATION",
]);

function stableStringify(value) {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

function normalizeWhatsAppPhone(phone) {
  if (typeof phone !== "string" && typeof phone !== "number") {
    throw new TypeError("phone is required");
  }
  const value = String(phone).trim();
  if (!/^\+?[1-9]\d{6,14}$/.test(value)) {
    throw new TypeError("phone must be a valid international phone number");
  }
  return value;
}

export function createWorkflowService(repository, messagingService, scheduler) {
  async function processIncoming({
    phone,
    text,
    name = null,
    providerMessageId = null,
  }) {
    if (typeof text !== "string" || !text.trim() || text.length > 4096) {
      throw new TypeError(
        "text must be a non-empty string of at most 4096 characters"
      );
    }

    const normalizedPhone = normalizeWhatsAppPhone(phone);
    if (
      providerMessageId !== null &&
      (typeof providerMessageId !== "string" || !providerMessageId.trim())
    ) {
      throw new TypeError("providerMessageId must be a non-empty string");
    }

    if (providerMessageId) {
      const duplicate = repository.getMessageByProviderId(providerMessageId);
      if (duplicate) {
        return {
          duplicate: true,
          conversation: repository.getConversation(duplicate.conversation_id),
          reply: null,
          delivery: null,
        };
      }
    }

    const patientName =
      typeof name === "string" && name.trim()
        ? name.trim().slice(0, 100)
        : null;
    let conversation = repository.findOrCreateConversation(
      normalizedPhone,
      patientName
    );
    const priorState = conversation.state;
    const lastPatientMessageAt = new Date().toISOString();
    let incoming;
    try {
      incoming = repository.addMessage({
        conversationId: conversation.id,
        direction: "INCOMING",
        content: text,
        providerMessageId,
        status: "DELIVERED",
      });
    } catch (error) {
      if (providerMessageId && repository.getMessageByProviderId(providerMessageId)) {
        return {
          duplicate: true,
          conversation,
          reply: null,
          delivery: null,
        };
      }
      throw error;
    }

    const workflowInput = {
      phone: conversation.phone,
      state: conversation.state,
      context: conversation.context,
      status: conversation.status,
      consentStatus: conversation.consent_status,
      followUpEligible: conversation.follow_up_eligible,
      followUpUsed: conversation.follow_up_used,
      booking_status: conversation.booking_status,
      handedOver: conversation.handed_over,
      lastPatientMessageAt,
    };
    const result = transitionConversation(workflowInput, text, {
      emergencyNumber: process.env.EXCELCARE_VERIFIED_EMERGENCY_NUMBER,
      directionsUrl: process.env.EXCELCARE_VERIFIED_EMERGENCY_DIRECTIONS_URL,
    });
    const state = result.state;
    const eligible =
      (qualifyingStates.has(state.state) || Boolean(state.followUpEligible)) &&
      state.status === "ACTIVE" &&
      state.consentStatus === "YES" &&
      !state.handedOver &&
      !["VERIFICATION_PENDING", "REQUEST_SUBMITTED", "APPOINTMENT_CONFIRMED"].includes(state.booking_status);

    conversation = repository.updateConversation(conversation.id, {
      state: state.state,
      context: state.context,
      status: state.status || "ACTIVE",
      consent_status: state.consentStatus,
      booking_status: state.booking_status || conversation.booking_status,
      follow_up_eligible: eligible,
      last_patient_message_at: lastPatientMessageAt,
      handed_over: state.handedOver,
    });
    if (state.consentStatus !== workflowInput.consentStatus) {
      repository.recordConsent(conversation.id, state.consentStatus);
    }

    const cancellationReason =
      result.flags.actions?.cancelFollowUp || "PATIENT_REPLY";
    repository.cancelFollowUp(conversation.id, cancellationReason);
    if (result.flags.actions?.cancelFollowUp) {
      repository.logWorkflow(
        conversation.id,
        "FOLLOWUP_CANCELLED",
        priorState,
        state.state,
        { reason: cancellationReason }
      );
      console.info("WhatsApp follow-up cancelled", {
        conversationId: conversation.id,
        reason: cancellationReason,
      });
    }

    if (result.flags.actions?.handover) {
      const handover = repository.createHandover(
        conversation.id,
        result.flags.actions.handover.reason
      );
      repository.logWorkflow(
        conversation.id,
        "HANDOVER_CREATED",
        priorState,
        state.state,
        { handoverId: handover.id }
      );
      console.info("WhatsApp reception handover recorded", {
        conversationId: conversation.id,
        handoverId: handover.id,
        notification: handover.notification?.status || "UNAVAILABLE",
      });
      if (state.state !== "EMERGENCY") {
        conversation = repository.updateConversation(conversation.id, {
          state: "HANDED_OVER",
          handed_over: true,
          follow_up_eligible: false,
        });
        state.state = "HANDED_OVER";
        state.handedOver = true;
      }
    }

    logTransition(
      conversation,
      priorState,
      state.state,
      result.flags.emergency ? "EMERGENCY" : "MESSAGE_PROCESSED",
      { emergency: result.flags.emergency, handover: Boolean(state.handedOver) }
    );

    if (eligible && !result.flags.actions?.cancelFollowUp) {
      scheduler.schedule(conversation);
    }

    // Keep receiving and persisting patient messages during a staff takeover,
    // but only emergency overrides may generate an automated reply.
    if (workflowInput.handedOver && !result.flags.emergency) {
      return {
        duplicate: false,
        incomingMessageId: incoming.id,
        conversation,
        reply: null,
        state,
        flags: result.flags,
        delivery: null,
        automationPaused: true,
      };
    }

    const delivery = await messagingService.sendText(
      conversation,
      result.reply,
      { purpose: result.flags.emergency ? "emergency" : "workflow" }
    );

    return {
      duplicate: false,
      incomingMessageId: incoming.id,
      conversation,
      reply: result.reply,
      state,
      flags: result.flags,
      delivery,
    };
  }

  function logTransition(conversation, previousState, newState, event, metadata) {
    repository.logWorkflow(
      conversation.id,
      event,
      previousState,
      newState,
      metadata
    );
    console.info("WhatsApp workflow transition", {
      conversationId: conversation.id,
      previousState,
      newState,
      event,
    });
  }

  async function handleIncomingWebhook(payload) {
    const phone = payload?.from;
    const text = payload?.text;
    const providerMessageId = payload?.messageId || null;
    const eventType = "INCOMING_MESSAGE";
    if (
      !phone ||
      typeof text !== "string" ||
      !text.trim() ||
      text.length > 4096
    ) {
      throw new TypeError(
        "webhook requires from and non-empty text fields no longer than 4096 characters"
      );
    }
    const normalizedPhone = normalizeWhatsAppPhone(phone);
    if (
      providerMessageId !== null &&
      (typeof providerMessageId !== "string" ||
        !providerMessageId.trim() ||
        providerMessageId.length > 256)
    ) {
      throw new TypeError("webhook messageId is invalid");
    }
    const payloadHash = createHash("sha256")
      .update(
        providerMessageId
          ? `${eventType}:${providerMessageId}`
          : stableStringify(payload)
      )
      .digest("hex");

    const reserved = repository.reserveWebhookEvent({
      eventType,
      providerMessageId,
      payloadHash,
    });
    if (!reserved) return { duplicate: true };

    try {
      const result = await processIncoming({
        phone: normalizedPhone,
        text,
        name: typeof payload.name === "string" ? payload.name : null,
        providerMessageId,
      });
      repository.finishWebhookEvent(payloadHash);
      return result;
    } catch (error) {
      repository.finishWebhookEvent(payloadHash, error.code || "PROCESSING_FAILED");
      throw error;
    }
  }

  function handleStatusWebhook(payload) {
    const providerMessageId = payload?.messageId;
    if (typeof providerMessageId !== "string" || !providerMessageId) {
      throw new TypeError("webhook requires a messageId");
    }
    const rawStatus = String(payload.status || "").toLocaleLowerCase();
    const eventType = "MESSAGE_STATUS";
    const payloadHash = createHash("sha256")
      .update(`${eventType}:${providerMessageId}:${rawStatus}`)
      .digest("hex");
    const reserved = repository.reserveWebhookEvent({
      eventType,
      providerMessageId,
      payloadHash,
    });
    if (!reserved) return { updated: false, duplicate: true };

    try {
      const normalizedStatus = {
        queued: "QUEUED",
        sent: "SENT",
        delivered: "DELIVERED",
        read: "READ",
        failed: "FAILED",
      }[rawStatus] || "UNKNOWN";
      const updated = repository.updateMessageStatus(
        providerMessageId,
        normalizedStatus,
        normalizedStatus === "FAILED" ? "PROVIDER_DELIVERY_FAILED" : null
      );
      repository.finishWebhookEvent(payloadHash);
      return { updated, status: normalizedStatus, duplicate: false };
    } catch (error) {
      repository.finishWebhookEvent(payloadHash, error.code || "PROCESSING_FAILED");
      throw error;
    }
  }

  return {
    processIncoming,
    handleIncomingWebhook,
    handleStatusWebhook,
  };
}

export { normalizeWhatsAppPhone };
