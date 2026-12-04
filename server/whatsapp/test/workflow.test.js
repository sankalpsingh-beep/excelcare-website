import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  processMessage,
  resetConversation,
  transitionConversation,
} from "../engine/workflowEngine.js";
import { createDatabase } from "../db.js";
import { WhatsAppRepository } from "../repositories/whatsapp.repository.js";
import { createFollowUpScheduler, getFollowUpTime } from "../services/followup.scheduler.js";
import { createMessagingService } from "../services/messaging.service.js";
import { createWorkflowService } from "../services/workflow.service.js";

function freshState(overrides = {}) {
  return {
    phone: "+14155550123",
    state: "NEW",
    context: {},
    status: "ACTIVE",
    consentStatus: "PENDING",
    followUpEligible: false,
    followUpUsed: false,
    handedOver: false,
    lastPatientMessageAt: null,
    ...overrides,
  };
}

function createTestServices(database) {
  const repository = new WhatsAppRepository(database);
  const messaging = createMessagingService(
    repository,
    {},
    { mockMode: true }
  );
  const scheduler = createFollowUpScheduler(repository, messaging);
  const workflow = createWorkflowService(repository, messaging, scheduler);
  return { repository, messaging, scheduler, workflow };
}

test("first message asks follow-up consent and supports no-consent continuation", () => {
  const welcome = transitionConversation(freshState(), "Hello");
  assert.equal(welcome.state.state, "CONSENT");
  assert.match(welcome.reply, /YES or NO/);
  assert.equal(transitionConversation(freshState(), "MAIN MENU").state.state, "CONSENT");

  const menu = transitionConversation(welcome.state, "NO");
  assert.equal(menu.state.state, "MAIN_MENU");
  assert.equal(menu.state.consentStatus, "NO");
  assert.match(menu.reply, /1\. Book Appointment/);

  const branch = transitionConversation(menu.state, "2");
  assert.equal(branch.state.state, "SPECIALITIES");
  assert.match(branch.reply, /Orthopaedics/);

  const unanswered = transitionConversation(
    transitionConversation(freshState(), "Hello").state,
    "I would like to continue"
  );
  const delayedConsent = transitionConversation(unanswered.state, "YES");
  assert.equal(delayedConsent.state.consentStatus, "YES");
  assert.equal(delayedConsent.state.state, "MAIN_MENU");
});

test("YES consent and all eight menu choices work with Back and Main Menu", () => {
  let state = transitionConversation(freshState(), "Hello").state;
  state = transitionConversation(state, "YES").state;
  assert.equal(state.consentStatus, "YES");
  assert.equal(state.state, "MAIN_MENU");

  const expectedStates = [
    "APPOINTMENT",
    "SPECIALITIES",
    "HOSPITAL_SERVICES",
    "DIAGNOSTICS",
    "HOME_SERVICES",
    "SECOND_OPINION",
    "LOCATION",
    "RECEPTION",
  ];

  for (let index = 0; index < expectedStates.length; index += 1) {
    const selected = transitionConversation(state, String(index + 1));
    assert.equal(selected.state.state, expectedStates[index]);
    if (index === 7) {
      assert.match(selected.reply, /Appointments/);
      state = transitionConversation(selected.state, "BACK").state;
    } else {
      state = transitionConversation(selected.state, "MAIN MENU").state;
    }
    assert.equal(state.state, "MAIN_MENU");
  }

  const invalid = transitionConversation(state, "unknown menu option");
  assert.match(invalid.reply, /valid option/);
});

test("speciality and service lists accept text and numbered selections", () => {
  let result = transitionConversation(
    freshState({ state: "MAIN_MENU", consentStatus: "NO" }),
    "Our Specialities"
  );
  assert.equal(result.state.state, "SPECIALITIES");
  result = transitionConversation(result.state, "1");
  assert.equal(result.state.context.selectedItem, "Orthopaedics");

  result = transitionConversation(
    freshState({ state: "MAIN_MENU", consentStatus: "NO" }),
    "3"
  );
  assert.equal(result.state.state, "HOSPITAL_SERVICES");
  result = transitionConversation(result.state, "Dialysis");
  assert.equal(result.state.context.selectedItem, "Dialysis");
});

test("speciality flow returns a response, supports Back, and allows later menu selection", () => {
  let state = transitionConversation(freshState(), "Hi").state;
  state = transitionConversation(state, "NO").state;
  state = transitionConversation(state, "2").state;
  assert.equal(state.state, "SPECIALITIES");
  const specialityReply = transitionConversation(state, "Orthopaedics").reply;
  assert.match(specialityReply, /Choose an associated specialist/);
  assert.doesNotMatch(specialityReply, /No speciality-specific information is configured/i);
  state = transitionConversation(state, "BACK").state;
  assert.equal(state.state, "MAIN_MENU");
  const diagnostics = transitionConversation(state, "4");
  assert.equal(diagnostics.state.state, "DIAGNOSTICS");
  assert.match(diagnostics.reply, /Lab Tests/);
});

test("every service, diagnostic, home service, and second opinion selection has a safe next step", () => {
  const main = freshState({ state: "MAIN_MENU", consentStatus: "NO" });
  for (const [menu, entries, stateName] of [
    ["2", ["Orthopaedics", "Cardiology", "General Medicine", "Pulmonology", "General Surgery", "Sports Medicine", "Neuro & Spine Surgery", "Oncology", "Geriatrics", "Other"], "SPECIALITIES"],
    ["3", ["Emergency", "ICU & Critical Care", "Surgery", "Dialysis", "Other"], "HOSPITAL_SERVICES"],
    ["4", ["Lab Tests", "Imaging & Scans", "Health Packages", "Home Sample Collection"], "DIAGNOSTICS"],
    ["5", ["Home Sleep Study", "Home Sample Collection", "Other"], "HOME_SERVICES"],
    ["6", ["Orthopaedics", "Cardiology", "General Medicine", "Pulmonology", "General Surgery", "Sports Medicine", "Neuro & Spine Surgery", "Oncology", "Geriatrics", "Other"], "SECOND_OPINION"],
  ]) {
    const list = transitionConversation(main, menu);
    assert.equal(list.state.state, stateName);
    for (const entry of entries) assert.ok(transitionConversation(list.state, entry).reply.length > 0, `${stateName}:${entry}`);
  }
  const emergency = transitionConversation(transitionConversation(main, "3").state, "Emergency");
  assert.equal(emergency.state.state, "EMERGENCY");
  assert.match(emergency.reply, /number has not been configured/i);
  const services = transitionConversation(main, "3");
  for (const serviceName of ["ICU & Critical Care", "Surgery", "Dialysis", "Other"]) {
    const selectedService = transitionConversation(services.state, serviceName);
    assert.match(selectedService.reply, /hospital appointment website/i);
    assert.match(selectedService.reply, /https:\/\/excelcare\.in\/book-appointment/);
    assert.match(selectedService.reply, /No appointment is booked or confirmed/i);
  }
  const diagnostics = transitionConversation(main, "4");
  for (const diagnosticName of ["Lab Tests", "Imaging & Scans", "Health Packages", "Home Sample Collection"]) {
    const selectedDiagnostic = transitionConversation(diagnostics.state, diagnosticName);
    assert.match(selectedDiagnostic.reply, /hospital appointment website/i);
    assert.match(selectedDiagnostic.reply, /https:\/\/excelcare\.in\/book-appointment/);
    assert.match(selectedDiagnostic.reply, /No appointment is booked or confirmed/i);
  }
  const secondOpinion = transitionConversation(main, "6");
  const cardiologyOpinion = transitionConversation(secondOpinion.state, "Cardiology");
  assert.match(cardiologyOpinion.reply, /hospital appointment website/i);
  assert.match(cardiologyOpinion.reply, /https:\/\/excelcare\.in\/book-appointment/);
  assert.match(cardiologyOpinion.reply, /No appointment is booked or confirmed/i);
  const orthopaedicsOpinion = transitionConversation(secondOpinion.state, "Orthopaedics");
  assert.match(orthopaedicsOpinion.reply, /hospital appointment website/i);
  assert.match(orthopaedicsOpinion.reply, /https:\/\/excelcare\.in\/book-appointment/);
  const orthopaedicsDoctor = transitionConversation(orthopaedicsOpinion.state, "Dr Karthick Hunse");
  assert.match(orthopaedicsDoctor.reply, /https:\/\/excelcare\.in\/book-appointment/);
  assert.match(transitionConversation(transitionConversation(main, "4").state, "Home Sample Collection").reply, /https:\/\/excelcare\.in\/book-appointment/);
});

test("configured specialist associations offer only listed doctors and show configured profile details", () => {
  const main = freshState({ state: "MAIN_MENU", consentStatus: "YES" });
  let result = transitionConversation(transitionConversation(main, "2").state, "Orthopaedics");
  assert.match(result.reply, /Dr Karthick Hunse/);
  assert.match(result.reply, /Choose an associated specialist/);
  result = transitionConversation(result.state, "Dr Karthick Hunse");
  assert.match(result.reply, /MBBS, DNB \(Orthopaedics\)/);
  assert.match(result.reply, /book-appointment/);

  let secondOpinion = transitionConversation(main, "6");
  secondOpinion = transitionConversation(secondOpinion.state, "Cardiology");
  assert.match(secondOpinion.reply, /Dr Suresh Krishnamurthy/);
  const specialist = transitionConversation(secondOpinion.state, "Dr Suresh Krishnamurthy");
  assert.match(specialist.reply, /second opinion is a specialist consultation/i);
  assert.match(specialist.reply, /cannot diagnose or interpret reports/i);
  assert.match(specialist.reply, /MD, FMMC/);

  const otherSpeciality = transitionConversation(transitionConversation(main, "2").state, "Other");
  assert.doesNotMatch(otherSpeciality.reply, /No speciality-specific information is configured/i);
  assert.match(otherSpeciality.reply, /No verified doctor association is configured/i);
  assert.match(otherSpeciality.reply, /book-appointment/);
});

test("home service selections offer the configured appointment booking link", () => {
  const main = freshState({ state: "MAIN_MENU", consentStatus: "NO" });
  const homeServices = transitionConversation(main, "5");
  const sleepStudy = transitionConversation(homeServices.state, "Home Sleep Study");
  assert.match(sleepStudy.reply, /Book or enquire through the hospital appointment website/);
  assert.match(sleepStudy.reply, /https:\/\/excelcare\.in\/book-appointment/);
  const sampleCollection = transitionConversation(homeServices.state, "Home Sample Collection");
  assert.match(sampleCollection.reply, /appointment booking/i);
  assert.match(sampleCollection.reply, /https:\/\/excelcare\.in\/book-appointment/);
});

test("appointment and location menu replies use configured hospital URLs", () => {
  const main = freshState({ state: "MAIN_MENU", consentStatus: "NO" });
  const appointment = transitionConversation(main, "1");
  assert.match(appointment.reply, /https:\/\/excelcare\.in\/book-appointment/);
  assert.match(appointment.reply, /no appointment is booked or confirmed/i);
  assert.match(appointment.reply, /Reply MAIN MENU/);
  assert.match(appointment.reply, /8 to Talk to Reception/);
  const location = transitionConversation(main, "7");
  assert.match(location.reply, /https:\/\/www\.google\.com\/maps\?cid=8905923705680600566/);
  assert.match(location.reply, /Reply MAIN MENU/);
  assert.match(location.reply, /8 to Talk to Reception/);
  assert.equal(transitionConversation(appointment.state, "MAIN MENU").state.state, "MAIN_MENU");
  const locationMenu = transitionConversation(location.state, "MAIN MENU");
  assert.equal(locationMenu.state.state, "MAIN_MENU");
  assert.equal(transitionConversation(locationMenu.state, "8").state.state, "RECEPTION");
  assert.match(transitionConversation(appointment.state, "anything").reply, /https:\/\/excelcare\.in\/book-appointment/);
  assert.match(transitionConversation(location.state, "anything").reply, /https:\/\/www\.google\.com\/maps\?cid=8905923705680600566/);
});

test("resume restores the saved enquiry state without resetting the used follow-up flag", () => {
  let state = transitionConversation(freshState({ state: "MAIN_MENU", consentStatus: "YES" }), "1").state;
  assert.equal(state.booking_status, "LINK_SHARED");
  state.followUpUsed = true;
  state = transitionConversation(state, "MAIN MENU").state;
  assert.equal(state.state, "MAIN_MENU");
  const resumed = transitionConversation(state, "Resume");
  assert.equal(resumed.state.state, "APPOINTMENT");
  assert.equal(resumed.state.followUpUsed, true);
  assert.match(resumed.reply, /book-appointment/);
});

test("emergency detection overrides every workflow state and disables follow-up", () => {
  const states = [
    "NEW", "WELCOME", "CONSENT", "MAIN_MENU", "APPOINTMENT", "SPECIALITIES",
    "HOSPITAL_SERVICES", "DIAGNOSTICS", "HOME_SERVICES", "SECOND_OPINION",
    "LOCATION", "RECEPTION", "HANDED_OVER", "CLOSED",
  ];
  for (const state of states) {
    const result = transitionConversation(
      freshState({ state, consentStatus: "YES", followUpEligible: true }),
      "I have severe chest pain"
    );
    assert.equal(result.state.state, "EMERGENCY");
    assert.equal(result.state.handedOver, true);
    assert.equal(result.state.consentStatus, "DISABLED");
    assert.equal(result.flags.followUpConsentEnabled, false);
    assert.equal(result.flags.actions.cancelFollowUp, "EMERGENCY");
    assert.match(result.reply, /do not wait for a WhatsApp reply/i);
  }
});

test("verified emergency contact is used only when configured as a valid phone", () => {
  const response = transitionConversation(freshState(), "Emergency", {
    emergencyNumber: "+14155550123",
    directionsUrl: "https://example.org/directions",
  });
  assert.match(response.reply, /call \+14155550123 immediately/);
  assert.match(response.reply, /tel:\+14155550123/);
  assert.match(response.reply, /https:\/\/example.org\/directions/);

  const unverified = transitionConversation(freshState(), "Emergency", {
    emergencyNumber: "[PHONE TO BE CONFIGURED]",
  });
  assert.doesNotMatch(unverified.reply, /\[PHONE/);
});

test("common emergency phrases interrupt any workflow and repeated triggers stay safe", () => {
  for (const phrase of ["emergency", "urgent emergency", "need an ambulance", "severe breathing difficulty", "chest pain emergency"]) {
    const state = freshState({ state: "DIAGNOSTICS", consentStatus: "YES", followUpEligible: true });
    const result = transitionConversation(state, phrase);
    assert.equal(result.state.state, "EMERGENCY", phrase);
    assert.match(result.reply, /do not wait for a WhatsApp reply/i);
    assert.equal(transitionConversation(result.state, phrase).state.state, "EMERGENCY");
  }
});

test("STOP cancels normal workflow and reception waits for enquiry context", () => {
  const stopped = transitionConversation(
    freshState({ state: "MAIN_MENU", consentStatus: "YES" }),
    "STOP"
  );
  assert.equal(stopped.state.state, "CLOSED");
  assert.equal(stopped.state.consentStatus, "STOPPED");
  assert.equal(stopped.state.followUpEligible, false);

  const receptionPrompt = transitionConversation(
    freshState({ state: "MAIN_MENU", consentStatus: "YES" }),
    "8"
  );
  assert.equal(receptionPrompt.state.state, "RECEPTION");
  assert.equal(receptionPrompt.state.handedOver, false);
  assert.match(receptionPrompt.reply, /Appointments/);
  const handover = transitionConversation(
    transitionConversation(receptionPrompt.state, "Appointments").state,
    "I need help with an appointment"
  );
  assert.equal(handover.state.state, "HANDED_OVER");
  assert.equal(handover.state.handedOver, true);
  assert.equal(handover.flags.actions.handover.reason, "Appointments: I need help with an appointment");
});

test("reception offers the configured phone as a clickable call link without claiming verification", () => {
  const previousPhone = process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE;
  try {
    delete process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE;
    const unconfigured = transitionConversation(freshState({ state: "MAIN_MENU", consentStatus: "NO" }), "8");
    assert.match(unconfigured.reply, /tel:\+919180129834/);
    assert.doesNotMatch(unconfigured.reply, /verified/i);

    process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE = "+918080001234";
    const configured = transitionConversation(freshState({ state: "MAIN_MENU", consentStatus: "NO" }), "8");
    assert.match(configured.reply, /tel:\+918080001234/);
    const category = transitionConversation(configured.state, "Appointments");
    const handover = transitionConversation(category.state, "I need help booking an appointment");
    assert.match(handover.reply, /tel:\+918080001234/);
    assert.match(handover.reply, /Reception has not been notified by this system/i);
  } finally {
    if (previousPhone === undefined) delete process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE;
    else process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE = previousPhone;
  }
});

test("in-memory conversation exports preserve the workflow API", () => {
  const phone = "+14155550999";
  resetConversation(phone);
  assert.equal(processMessage(phone, "Hi").state.state, "CONSENT");
  assert.equal(processMessage(phone, "YES").state.state, "MAIN_MENU");
  assert.equal(processMessage(phone, "MAIN MENU").state.state, "MAIN_MENU");
  assert.equal(resetConversation(phone), true);
});

test("follow-up time is 24 hours later and deferred to the IST sending window", () => {
  assert.equal(
    getFollowUpTime("2026-01-01T04:00:00.000Z"),
    "2026-01-02T04:00:00.000Z"
  );
  assert.equal(
    getFollowUpTime("2026-01-01T18:00:00.000Z"),
    "2026-01-03T03:30:00.000Z"
  );
});

test("SQLite conversation, messages, follow-ups and handovers persist across reopen", () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), "excelcare-whatsapp-"));
  const databasePath = path.join(directory, "test.sqlite");
  let database = null;
  try {
    database = createDatabase(databasePath);
    let repository = new WhatsAppRepository(database);
    const conversation = repository.findOrCreateConversation("+14155550123");
    repository.addMessage({
      conversationId: conversation.id,
      direction: "INCOMING",
      content: "Hello",
      providerMessageId: "provider-msg-1",
    });
    repository.updateConversation(conversation.id, {
      consent_status: "YES",
      state: "APPOINTMENT",
      follow_up_eligible: true,
      last_patient_message_at: "2026-01-01T04:00:00.000Z",
    });
    repository.scheduleFollowUp(
      conversation.id,
      "2026-01-02T04:00:00.000Z"
    );
    repository.createHandover(conversation.id, "Patient requested reception");
    const openHandover = repository.getOpenHandover(conversation.id);
    assert.equal(repository.getReceptionNotification(openHandover.id).status, "PENDING");
    database.close();
    database = null;

    database = createDatabase(databasePath);
    repository = new WhatsAppRepository(database);
    assert.equal(repository.getConversation(conversation.id).state, "APPOINTMENT");
    assert.equal(repository.listMessages(conversation.id).length, 1);
    assert.equal(repository.getFollowUp(conversation.id).status, "PENDING");
    assert.equal(repository.getOpenHandover(conversation.id).status, "PENDING");
    database.close();
    database = null;
  } finally {
    database?.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test("incoming webhook is idempotent and only creates one reply", async () => {
  const database = createDatabase(":memory:");
  const { repository, workflow } = createTestServices(database);
  const event = {
    from: "+14155550123",
    text: "Hello",
    messageId: "provider-message-1",
  };
  const first = await workflow.handleIncomingWebhook(event);
  const duplicate = await workflow.handleIncomingWebhook(event);

  assert.equal(first.duplicate, false);
  assert.equal(first.state.state, "CONSENT");
  assert.equal(duplicate.duplicate, true);
  assert.equal(repository.listConversations().length, 1);
  assert.equal(repository.listMessages(first.conversation.id).length, 2);
  database.close();
});

test("staff takeover persists patient messages without automated replies, while emergencies override", async () => {
  const database = createDatabase(":memory:");
  const { repository, workflow } = createTestServices(database);
  const conversation = repository.findOrCreateConversation("+14155550127");
  repository.updateConversation(conversation.id, {
    state: "HANDED_OVER",
    handed_over: true,
    follow_up_eligible: false,
  });
  repository.createHandover(conversation.id, "Appointments: booking assistance");

  const routine = await workflow.processIncoming({
    phone: conversation.phone,
    text: "Thank you",
    providerMessageId: "during-handover-routine",
  });
  assert.equal(routine.automationPaused, true);
  assert.equal(routine.reply, null);
  assert.equal(repository.listMessages(conversation.id).length, 1);

  const emergency = await workflow.processIncoming({
    phone: conversation.phone,
    text: "chest pain emergency",
    providerMessageId: "during-handover-emergency",
  });
  assert.equal(emergency.flags.emergency, true);
  assert.equal(emergency.delivery.mocked, true);
  assert.equal(repository.listMessages(conversation.id).length, 3);
  database.close();
});

test("delivery status webhook normalizes statuses and is idempotent", () => {
  const database = createDatabase(":memory:");
  const { repository, workflow } = createTestServices(database);
  const conversation = repository.findOrCreateConversation("+14155550126");
  repository.addMessage({
    conversationId: conversation.id,
    direction: "OUTGOING",
    content: "Test response",
    providerMessageId: "provider-out-1",
  });

  const delivered = workflow.handleStatusWebhook({
    messageId: "provider-out-1",
    status: "delivered",
  });
  const duplicate = workflow.handleStatusWebhook({
    messageId: "provider-out-1",
    status: "delivered",
  });
  assert.equal(delivered.updated, true);
  assert.equal(delivered.status, "DELIVERED");
  assert.equal(duplicate.duplicate, true);
  assert.equal(repository.getMessageByProviderId("provider-out-1").status, "DELIVERED");
  database.close();
});

test("workflow persists follow-up eligibility only after explicit consent and enquiry", async () => {
  const database = createDatabase(":memory:");
  const { repository, workflow } = createTestServices(database);
  let result = await workflow.processIncoming({
    phone: "+14155550124",
    text: "Hello",
  });
  result = await workflow.processIncoming({
    phone: "+14155550124",
    text: "YES",
  });
  assert.ok(!repository.getFollowUp(result.conversation.id));

  result = await workflow.processIncoming({
    phone: "+14155550124",
    text: "1",
  });
  assert.equal(result.conversation.follow_up_eligible, true);
  assert.equal(repository.getFollowUp(result.conversation.id).consent, 1);
  database.close();
});

test("no consent produces no follow-up and consent decisions are persisted", async () => {
  const database = createDatabase(":memory:");
  const { repository, workflow } = createTestServices(database);
  let result = await workflow.processIncoming({ phone: "+14155550129", text: "Hello" });
  result = await workflow.processIncoming({ phone: "+14155550129", text: "I have a question" });
  result = await workflow.processIncoming({ phone: "+14155550129", text: "1" });
  assert.equal(result.conversation.consent_status, "PENDING");
  assert.equal(result.conversation.follow_up_eligible, false);
  assert.equal(repository.getFollowUp(result.conversation.id), undefined);
  await workflow.processIncoming({ phone: "+14155550129", text: "YES" });
  assert.deepEqual(repository.listConsentHistory(result.conversation.id).map((item) => item.consent_status), ["YES"]);
  database.close();
});

test("user reported submission is verification pending and cancels follow-up", async () => {
  const database = createDatabase(":memory:");
  const { repository, workflow } = createTestServices(database);
  await workflow.processIncoming({ phone: "+14155550130", text: "Hi" });
  await workflow.processIncoming({ phone: "+14155550130", text: "YES" });
  let result = await workflow.processIncoming({ phone: "+14155550130", text: "1" });
  assert.equal(repository.getFollowUp(result.conversation.id).status, "PENDING");
  result = await workflow.processIncoming({ phone: "+14155550130", text: "Already Submitted" });
  assert.equal(result.conversation.booking_status, "VERIFICATION_PENDING");
  assert.equal(repository.getFollowUp(result.conversation.id).status, "CANCELLED");
  database.close();
});

test("scheduler never marks mock-mode messages as sent or consumes consent", async () => {
  const database = createDatabase(":memory:");
  const { repository, messaging, scheduler } = createTestServices(database);
  let conversation = repository.findOrCreateConversation("+14155550125");
  conversation = repository.updateConversation(conversation.id, {
    consent_status: "YES",
    state: "APPOINTMENT",
    follow_up_eligible: true,
    last_patient_message_at: "2026-01-01T04:00:00.000Z",
  });
  repository.scheduleFollowUp(conversation.id, "2026-01-02T04:00:00.000Z");
  const dueTime = new Date("2026-01-02T04:01:00.000Z");
  const schedulerWithClock = createFollowUpScheduler(repository, messaging, {
    now: () => dueTime,
  });
  const result = await schedulerWithClock.processDue();

  assert.equal(result.skipped, 1);
  assert.equal(repository.getFollowUp(conversation.id).status, "BLOCKED");
  assert.equal(repository.getConversation(conversation.id).follow_up_used, false);
  database.close();
});

test("failed follow-up is logged, flagged for staff, and never retried", async () => {
  const priorTemplate = process.env.IIS_CONNECT_FOLLOWUP_TEMPLATE;
  process.env.IIS_CONNECT_FOLLOWUP_TEMPLATE = "approved-test-template";
  const database = createDatabase(":memory:");
  const repository = new WhatsAppRepository(database);
  const conversation = repository.findOrCreateConversation("+14155550131");
  repository.updateConversation(conversation.id, {
    consent_status: "YES", state: "APPOINTMENT", follow_up_eligible: true,
    last_patient_message_at: "2026-01-01T04:00:00.000Z",
  });
  repository.scheduleFollowUp(conversation.id, "2026-01-02T04:00:00.000Z");
  let attempts = 0;
  const scheduler = createFollowUpScheduler(repository, {
    async sendText() { attempts += 1; return { status: "FAILED", mocked: false, errorCode: "DELIVERY_FAILED" }; },
    async sendTemplate() { attempts += 1; return { status: "FAILED", mocked: false, errorCode: "DELIVERY_FAILED" }; },
  }, { now: () => new Date("2026-01-02T04:01:00.000Z") });
  await scheduler.processDue();
  await scheduler.processDue();
  assert.equal(attempts, 1);
  assert.equal(repository.getFollowUp(conversation.id).status, "FAILED");
  assert.equal(repository.listStaffAlerts("PENDING").length, 1);
  assert.equal(repository.getConversation(conversation.id).follow_up_used, false);
  database.close();
  if (priorTemplate === undefined) delete process.env.IIS_CONNECT_FOLLOWUP_TEMPLATE;
  else process.env.IIS_CONNECT_FOLLOWUP_TEMPLATE = priorTemplate;
});
