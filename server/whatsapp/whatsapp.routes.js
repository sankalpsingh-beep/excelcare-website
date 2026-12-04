import express from "express";
import {
  followUpScheduler,
  messagingService,
  whatsappRepository,
  workflowService,
} from "./whatsapp.container.js";
import { createWhatsAppController } from "./controllers/whatsapp.controller.js";

const router = express.Router();
const controller = createWhatsAppController({
  repository: whatsappRepository,
  messagingService,
  followUpScheduler,
  workflowService,
});
const admin = controller.adminMiddleware;
const webhook = controller.webhookMiddleware;

router.get("/health", controller.health);
router.get("/health/provider", admin, controller.provider.health);

router.post(
  "/webhook/incoming",
  controller.rateLimit({ max: 120 }),
  webhook,
  controller.incomingWebhook
);
router.post(
  "/webhook/status",
  controller.rateLimit({ max: 240 }),
  webhook,
  controller.statusWebhook
);

router.get("/menu", controller.menu);
router.post("/chat/process", controller.rateLimit({ max: 120 }), controller.previewProcess);
router.post("/chat/reset/:sessionId", controller.rateLimit({ max: 30 }), controller.previewReset);
router.get("/emergency/info", controller.emergencyInfo);
router.get("/hospital/specialities", controller.knowledge.specialities);
router.get("/hospital/doctors", controller.knowledge.doctors);
router.get("/hospital/doctors/:id", controller.knowledge.doctor);
router.get("/hospital/services", controller.knowledge.services);
router.get("/hospital/diagnostics", controller.knowledge.diagnostics);
router.get("/hospital/home-services", controller.knowledge.homeServices);
router.get("/hospital/locations", controller.knowledge.locations);
router.get("/hospital/links", controller.knowledge.links);
router.get("/hospital/knowledge", admin, controller.knowledge.configured);
router.get("/reception/outbox", admin, controller.listReceptionOutbox);

router.post("/workflow/process", admin, controller.processWorkflow);
router.post("/workflow/menu/select", admin, controller.processMenuSelection);
router.get("/workflow/state/:id", admin, controller.getConversation);
router.post("/workflow/reset/:id", admin, controller.resetWorkflow);

router.get("/conversations", admin, controller.listConversations);
router.post("/conversations", admin, controller.createConversation);
router.get("/conversations/:id/history", admin, controller.conversationHistory);
router.get("/conversations/:id", admin, controller.getConversation);
router.patch("/conversations/:id", admin, controller.updateConversation);
router.post("/conversations/:id/close", admin, controller.closeConversation);

router.post("/messages/send", admin, controller.sendMessage);
router.post("/messages/template", admin, controller.sendTemplate);
router.post("/messages/media", admin, controller.sendMedia);
router.get("/messages/:id", admin, controller.getMessage);

router.get("/followups", admin, controller.listFollowUps);
router.get("/staff-alerts", admin, controller.listStaffAlerts);
router.post("/followups/enroll", admin, controller.enrollFollowUp);
router.post("/followups/cancel", admin, controller.cancelFollowUp);
router.post("/followups/process", admin, controller.processFollowUps);
router.get("/followups/:conversationId", admin, controller.getFollowUp);

router.post("/handover", admin, controller.createHandover);
router.get("/handover", admin, controller.listHandovers);
router.get("/handover/:id", admin, controller.getHandover);
router.patch("/handover/:id/status", admin, controller.updateHandover);
router.post("/handover/:id/release", admin, controller.releaseHandover);
router.post("/handover/:id/reply", admin, controller.replyToHandover);
router.post("/booking/status", admin, controller.updateBookingStatus);

router.post("/emergency/trigger", admin, controller.triggerEmergency);

router.get("/provider/auth/test", admin, controller.provider.testAuth);
router.get("/provider/templates", admin, controller.provider.templates);
router.get("/provider/balance", admin, controller.provider.balance);
router.post("/provider/send", admin, controller.sendMessage);
router.post("/provider/template", admin, controller.sendTemplate);
router.post("/provider/media", admin, controller.sendMedia);
router.get("/provider/status/:id", admin, controller.getMessage);

// Keep the original route available, but require administrative authentication.
router.get("/auth/test", admin, controller.provider.testAuth);

router.use(controller.errorHandler);

export default router;
