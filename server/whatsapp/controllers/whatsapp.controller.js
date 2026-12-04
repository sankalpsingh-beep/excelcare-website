import { createHttpUtilities } from "./http.js";
import { createKnowledgeProviderController } from "./knowledge-provider.controller.js";
import { createMessagingController } from "./messaging.controller.js";
import { createOperationsController } from "./operations.controller.js";
import { createWorkflowController } from "./workflow.controller.js";

export function createWhatsAppController(services) {
  const http = createHttpUtilities();
  return {
    ...http,
    ...createWorkflowController(services, http),
    ...createMessagingController(services, http),
    ...createOperationsController(services, http),
    ...createKnowledgeProviderController(http),
  };
}
