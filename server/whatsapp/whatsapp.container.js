import { getDatabase } from "./db.js";
import { WhatsAppRepository } from "./repositories/whatsapp.repository.js";
import { createMessagingService } from "./services/messaging.service.js";
import { createFollowUpScheduler } from "./services/followup.scheduler.js";
import { createWorkflowService } from "./services/workflow.service.js";

export const whatsappRepository = new WhatsAppRepository(getDatabase());
export const messagingService = createMessagingService(whatsappRepository);
export const followUpScheduler = createFollowUpScheduler(
  whatsappRepository,
  messagingService
);
export const workflowService = createWorkflowService(
  whatsappRepository,
  messagingService,
  followUpScheduler
);

followUpScheduler.start();
