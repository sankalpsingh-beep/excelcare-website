import { normalizeWhatsAppPhone } from "../services/workflow.service.js";
import { HttpError } from "./http.js";

export function createMessagingController(services, http) {
  const { repository, messagingService } = services;
  const {
    asyncHandler,
    requireObjectBody,
    requireString,
    success,
  } = http;

  const sendMessage = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const phone = normalizeWhatsAppPhone(requireString(req.body.to, "to"));
    const text = requireString(req.body.message, "message");
    const conversation = repository.findOrCreateConversation(phone);
    const delivery = await messagingService.sendText(conversation, text, {
      purpose: typeof req.body.purpose === "string" ? req.body.purpose : "admin",
    });
    if (delivery.status === "FAILED") {
      throw new HttpError(502, "MESSAGE_SEND_FAILED", "Message could not be sent");
    }
    return success(
      res,
      delivery,
      delivery.mocked ? "Mock message recorded; nothing was sent" : "Message accepted"
    );
  });

  const sendTemplate = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const phone = normalizeWhatsAppPhone(requireString(req.body.to, "to"));
    const templateName = requireString(req.body.templateName, "templateName");
    const conversation = repository.findOrCreateConversation(phone);
    const result = await messagingService.sendTemplate(
      conversation,
      templateName,
      Array.isArray(req.body.parameters) ? req.body.parameters : []
    );
    if (result.status === "FAILED") {
      throw new HttpError(502, "MESSAGE_SEND_FAILED", "Template message could not be sent");
    }
    return success(
      res,
      result,
      result.mocked ? "Mock message recorded; nothing was sent" : "Template message accepted"
    );
  });

  const sendMedia = asyncHandler(async (req, res) => {
    requireObjectBody(req.body);
    const phone = normalizeWhatsAppPhone(requireString(req.body.to, "to"));
    const mediaUrl = requireString(req.body.mediaUrl, "mediaUrl");
    let parsedMediaUrl;
    try {
      parsedMediaUrl = new URL(mediaUrl);
    } catch {
      throw new HttpError(400, "INVALID_REQUEST", "mediaUrl must be an HTTPS URL");
    }
    if (parsedMediaUrl.protocol !== "https:") {
      throw new HttpError(400, "INVALID_REQUEST", "mediaUrl must be an HTTPS URL");
    }
    const conversation = repository.findOrCreateConversation(phone);
    const result = await messagingService.sendMedia(conversation, {
      mediaUrl,
      caption: typeof req.body.caption === "string" ? req.body.caption : "",
    });
    if (result.status === "FAILED") {
      throw new HttpError(502, "MESSAGE_SEND_FAILED", "Media message could not be sent");
    }
    return success(
      res,
      result,
      result.mocked ? "Mock message recorded; nothing was sent" : "Media message accepted"
    );
  });

  const getMessage = (req, res) => {
    const message =
      repository.getMessage(req.params.id) ||
      repository.getMessageByProviderId(req.params.id);
    if (!message) {
      throw new HttpError(404, "MESSAGE_NOT_FOUND", "Message not found");
    }
    return success(res, message);
  };

  return { sendMessage, sendTemplate, sendMedia, getMessage };
}
