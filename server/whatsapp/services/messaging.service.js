import { whatsappConfig } from "../whatsapp.config.js";
import { ProviderError, whatsappService } from "../whatsapp.service.js";

const providerStatusMap = new Map([
  ["queued", "QUEUED"],
  ["sent", "SENT"],
  ["delivered", "DELIVERED"],
  ["read", "READ"],
  ["failed", "FAILED"],
]);

export function normalizeMessageStatus(status) {
  if (typeof status !== "string") return "UNKNOWN";
  return providerStatusMap.get(status.toLocaleLowerCase()) || "UNKNOWN";
}

export function createMessagingService(
  repository,
  provider = whatsappService,
  { mockMode = whatsappConfig.mockMode } = {}
) {
  async function sendText(conversation, text, { purpose = "workflow" } = {}) {
    const message = repository.addMessage({
      conversationId: conversation.id,
      direction: "OUTGOING",
      content: text,
      status: "QUEUED",
    });

    if (mockMode) {
      repository.updateMessageById(message.id, { status: "UNKNOWN" });
      return { messageId: message.id, status: "UNKNOWN", mocked: true };
    }

    try {
      const result = await provider.sendText({
        to: conversation.phone,
        text,
        purpose,
      });
      const providerMessageId = result?.messageId || result?.id || null;
      const status = normalizeMessageStatus(result?.status || "sent");
      repository.updateMessageById(message.id, {
        status,
        providerMessageId,
      });
      return {
        messageId: message.id,
        providerMessageId,
        status,
        mocked: false,
      };
    } catch (error) {
      if (!(error instanceof ProviderError)) throw error;
      repository.updateMessageById(message.id, {
        status: "FAILED",
        error: error.code || "PROVIDER_ERROR",
      });
      console.error("WhatsApp message delivery failed", {
        conversationId: conversation.id,
        messageId: message.id,
        code: error.code || "PROVIDER_ERROR",
      });
      return {
        messageId: message.id,
        status: "FAILED",
        mocked: false,
        errorCode: error.code || "PROVIDER_ERROR",
      };
    }
  }

  async function sendTemplate(conversation, templateName, parameters = []) {
    const message = repository.addMessage({
      conversationId: conversation.id,
      direction: "OUTGOING",
      messageType: "TEMPLATE",
      content: JSON.stringify({ templateName, parameters }),
      status: mockMode ? "UNKNOWN" : "QUEUED",
    });
    if (mockMode) {
      return { messageId: message.id, status: "UNKNOWN", mocked: true };
    }
    try {
      const result = await provider.sendTemplate({
        to: conversation.phone,
        templateName,
        parameters,
      });
      const providerMessageId = result?.messageId || result?.id || null;
      const status = normalizeMessageStatus(result?.status || "sent");
      repository.updateMessageById(message.id, { status, providerMessageId });
      return { messageId: message.id, providerMessageId, status, mocked: false };
    } catch (error) {
      if (!(error instanceof ProviderError)) throw error;
      repository.updateMessageById(message.id, {
        status: "FAILED",
        error: error.code,
      });
      return {
        messageId: message.id,
        status: "FAILED",
        mocked: false,
        errorCode: error.code,
      };
    }
  }

  async function sendMedia(conversation, media) {
    const message = repository.addMessage({
      conversationId: conversation.id,
      direction: "OUTGOING",
      messageType: "MEDIA",
      content: JSON.stringify(media),
      status: mockMode ? "UNKNOWN" : "QUEUED",
    });
    if (mockMode) {
      return { messageId: message.id, status: "UNKNOWN", mocked: true };
    }
    try {
      const result = await provider.sendMedia({
        to: conversation.phone,
        ...media,
      });
      const providerMessageId = result?.messageId || result?.id || null;
      const status = normalizeMessageStatus(result?.status || "sent");
      repository.updateMessageById(message.id, { status, providerMessageId });
      return { messageId: message.id, providerMessageId, status, mocked: false };
    } catch (error) {
      if (!(error instanceof ProviderError)) throw error;
      repository.updateMessageById(message.id, {
        status: "FAILED",
        error: error.code,
      });
      return {
        messageId: message.id,
        status: "FAILED",
        mocked: false,
        errorCode: error.code,
      };
    }
  }

  return { sendText, sendTemplate, sendMedia };
}
