import assert from "node:assert/strict";
import test from "node:test";

process.env.WHATSAPP_ADMIN_TOKEN = "test-admin-token";
process.env.IIS_CONNECT_WEBHOOK_SECRET = "test-webhook-secret";

const expressModule = await import("express");
const { createDatabase } = await import("../db.js");
const { WhatsAppRepository } = await import("../repositories/whatsapp.repository.js");
const { createMessagingService } = await import("../services/messaging.service.js");
const { createFollowUpScheduler } = await import("../services/followup.scheduler.js");
const { createWorkflowService } = await import("../services/workflow.service.js");
const { createWhatsAppController } = await import("../controllers/whatsapp.controller.js");

const express = expressModule.default;
const database = createDatabase(":memory:");
const repository = new WhatsAppRepository(database);
const messagingService = createMessagingService(repository, {}, { mockMode: true });
const followUpScheduler = createFollowUpScheduler(repository, messagingService);
const workflowService = createWorkflowService(
  repository,
  messagingService,
  followUpScheduler
);
const controller = createWhatsAppController({
  repository,
  messagingService,
  followUpScheduler,
  workflowService,
});
const app = express();
app.use(express.json({ limit: "32kb" }));
app.get("/health", controller.health);
app.get("/private", controller.adminMiddleware, (_req, res) =>
  res.json({ success: true })
);
app.post(
  "/webhook",
  controller.webhookMiddleware,
  controller.incomingWebhook
);
app.post("/chat/process", controller.previewProcess);
app.post("/chat/reset/:sessionId", controller.previewReset);
app.post("/booking/status", controller.adminMiddleware, controller.updateBookingStatus);
app.post("/handover/:id/reply", controller.adminMiddleware, controller.replyToHandover);
app.use(controller.errorHandler);

test("health reports local database health", async () => {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).data.database, "healthy");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("admin routes reject missing credentials and accept the configured token", async () => {
  const server = app.listen(0);
  try {
    const url = `http://127.0.0.1:${server.address().port}/private`;
    const denied = await fetch(url);
    assert.equal(denied.status, 401);
    assert.equal((await denied.json()).error.code, "UNAUTHORIZED");

    const allowed = await fetch(url, {
      headers: { authorization: "Bearer test-admin-token" },
    });
    assert.equal(allowed.status, 200);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("webhook rejects missing secrets and accepts configured secret", async () => {
  const server = app.listen(0);
  try {
    const url = `http://127.0.0.1:${server.address().port}/webhook`;
    const denied = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ from: "+14155550123", text: "Hello" }),
    });
    assert.equal(denied.status, 401);

    const accepted = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-webhook-secret": "test-webhook-secret",
      },
      body: JSON.stringify({ from: "+14155550123", text: "Hello", messageId: "api-test-1" }),
    });
    assert.equal(accepted.status, 202);
    assert.equal((await accepted.json()).data.accepted, true);

    const duplicate = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-webhook-secret": "test-webhook-secret",
      },
      body: JSON.stringify({ from: "+14155550123", text: "Hello", messageId: "api-test-1" }),
    });
    assert.equal(duplicate.status, 202);
    assert.equal((await duplicate.json()).data.duplicate, true);
    const conversation = repository.getActiveConversationByPhone("+14155550123");
    assert.equal(repository.listMessages(conversation.id).length, 2);

    const invalid = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-webhook-secret": "test-webhook-secret",
      },
      body: JSON.stringify({ sender: "missing-normalized-from", message: "missing-text" }),
    });
    assert.equal(invalid.status, 400);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("preview validates input, runs an isolated workflow, and can be reset", async () => {
  const server = app.listen(0);
  const conversationsBefore = repository.listConversations().length;
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    const invalid = await fetch(`${base}/chat/process`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId: "bad", message: "Hi" }),
    });
    assert.equal(invalid.status, 400);
    const request = (message) => fetch(`${base}/chat/process`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId: "CHAT-abcdef12", message }),
    });
    const welcome = await request("Hi");
    assert.equal((await welcome.json()).data.state.state, "CONSENT");
    const consent = await request("YES");
    assert.equal((await consent.json()).data.state.consentStatus, "YES");
    assert.equal(repository.listConversations().length, conversationsBefore);
    const reset = await fetch(`${base}/chat/reset/CHAT-abcdef12`, { method: "POST" });
    assert.equal((await reset.json()).data.reset, true);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("verified booking status updates require admin authentication", async () => {
  const server = app.listen(0);
  try {
    const conversation = repository.findOrCreateConversation("+14155550132");
    const url = `http://127.0.0.1:${server.address().port}/booking/status`;
    const body = JSON.stringify({ conversationId: conversation.id, status: "APPOINTMENT_CONFIRMED" });
    const denied = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body });
    assert.equal(denied.status, 401);
    const allowed = await fetch(url, {
      method: "POST", headers: { "content-type": "application/json", authorization: "Bearer test-admin-token" }, body,
    });
    assert.equal(allowed.status, 200);
    assert.equal(repository.getConversation(conversation.id).booking_status, "APPOINTMENT_CONFIRMED");
  } finally {
    await new Promise((resolve) => server.close(resolve));
    database.close();
  }
});

test("reception can reply only through an authenticated active handover", async () => {
  const testDatabase = createDatabase(":memory:");
  const testRepository = new WhatsAppRepository(testDatabase);
  const testMessaging = createMessagingService(testRepository, {}, { mockMode: true });
  const testScheduler = createFollowUpScheduler(testRepository, testMessaging);
  const testWorkflow = createWorkflowService(testRepository, testMessaging, testScheduler);
  const testController = createWhatsAppController({
    repository: testRepository,
    messagingService: testMessaging,
    followUpScheduler: testScheduler,
    workflowService: testWorkflow,
  });
  const testApp = express();
  testApp.use(express.json());
  testApp.post("/handover/:id/reply", testController.adminMiddleware, testController.replyToHandover);
  testApp.use(testController.errorHandler);
  const server = testApp.listen(0);
  try {
    const conversation = testRepository.findOrCreateConversation("+14155550133");
    testRepository.updateConversation(conversation.id, { state: "HANDED_OVER", handed_over: true });
    const handover = testRepository.createHandover(conversation.id, "Appointments: assistance");
    const url = `http://127.0.0.1:${server.address().port}/handover/${handover.id}/reply`;
    const body = JSON.stringify({ message: "Please call us back", staffId: "reception-test" });

    const denied = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body });
    assert.equal(denied.status, 401);

    const allowed = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer test-admin-token" },
      body,
    });
    assert.equal(allowed.status, 200);
    assert.match((await allowed.json()).message, /recorded locally; nothing was sent/i);
    assert.equal(testRepository.getHandover(handover.id).status, "IN_PROGRESS");
    const history = testRepository.listMessages(conversation.id);
    assert.equal(history.length, 1);
    assert.equal(history[0].direction, "OUTGOING");
    assert.equal(history[0].content, "Please call us back");
    assert.equal(history[0].status, "UNKNOWN");
  } finally {
    await new Promise((resolve) => server.close(resolve));
    testDatabase.close();
  }
});
