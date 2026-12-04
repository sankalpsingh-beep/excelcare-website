import { timestamp } from "../db.js";
import { excelcareFlow } from "../excelcare.flow.js";

const IST_OFFSET_MINUTES = 330;
const SEND_START_HOUR = 9;
const SEND_END_HOUR = 19;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function moveIntoSendingWindow(date) {
  const istDate = new Date(date.getTime() + IST_OFFSET_MINUTES * 60 * 1000);
  const hour = istDate.getUTCHours();
  if (hour >= SEND_START_HOUR && hour < SEND_END_HOUR) return date;

  istDate.setUTCHours(SEND_START_HOUR, 0, 0, 0);
  if (hour >= SEND_END_HOUR) {
    istDate.setUTCDate(istDate.getUTCDate() + 1);
  }
  return new Date(istDate.getTime() - IST_OFFSET_MINUTES * 60 * 1000);
}

function isWithinSendingWindow(date) {
  const ist = new Date(date.getTime() + IST_OFFSET_MINUTES * 60 * 1000);
  const hour = ist.getUTCHours();
  return hour >= SEND_START_HOUR && hour < SEND_END_HOUR;
}

export function getFollowUpTime(lastPatientMessageAt) {
  const lastMessageTime = Date.parse(lastPatientMessageAt);
  if (!Number.isFinite(lastMessageTime)) {
    throw new TypeError("lastPatientMessageAt must be a valid timestamp");
  }
  return moveIntoSendingWindow(new Date(lastMessageTime + ONE_DAY_MS)).toISOString();
}

export function createFollowUpScheduler(
  repository,
  messagingService,
  { intervalMs = 60_000, now = () => new Date() } = {}
) {
  let interval = null;
  let processing = false;

  function schedule(conversation) {
    if (
      conversation.consent_status !== "YES" ||
      conversation.handed_over ||
      conversation.follow_up_used ||
      !conversation.follow_up_eligible ||
      conversation.status !== "ACTIVE"
    ) {
      return false;
    }

    const scheduledAt = getFollowUpTime(
      conversation.last_patient_message_at
    );
    repository.scheduleFollowUp(conversation.id, scheduledAt);
    repository.logWorkflow(
      conversation.id,
      "FOLLOWUP_SCHEDULED",
      conversation.state,
      conversation.state,
      { scheduledAt }
    );
    console.info("WhatsApp follow-up scheduled", {
      conversationId: conversation.id,
      scheduledAt,
    });
    return true;
  }

  async function processDue() {
    if (processing) return { processed: 0, skipped: 0 };
    processing = true;
    let processed = 0;
    let skipped = 0;

    try {
      const currentTime = now();
      const dueFollowUps = repository.getDueFollowUps(currentTime.toISOString());
      for (const followUp of dueFollowUps) {
        const conversation = repository.getConversation(
          followUp.conversation_id
        );
        if (
          !conversation ||
          conversation.status !== "ACTIVE" ||
          conversation.consent_status !== "YES" ||
          !conversation.follow_up_eligible ||
          conversation.handed_over ||
          conversation.follow_up_used
        ) {
          repository.updateFollowUp(followUp.id, {
            status: "CANCELLED",
            cancellation_reason: "ELIGIBILITY_CHANGED",
          });
          skipped += 1;
          continue;
        }

        const eligibleAt = Date.parse(conversation.last_patient_message_at);
        if (
          !Number.isFinite(eligibleAt) ||
          currentTime.getTime() < eligibleAt + ONE_DAY_MS
        ) {
          repository.updateFollowUp(followUp.id, {
            scheduled_at: Number.isFinite(eligibleAt)
              ? getFollowUpTime(conversation.last_patient_message_at)
              : currentTime.toISOString(),
          });
          skipped += 1;
          continue;
        }

        if (!isWithinSendingWindow(currentTime)) {
          repository.updateFollowUp(followUp.id, {
            scheduled_at: moveIntoSendingWindow(currentTime).toISOString(),
          });
          skipped += 1;
          continue;
        }

        const messagingWindowOpen =
          currentTime.getTime() - eligibleAt < ONE_DAY_MS;
        const templateName = process.env.IIS_CONNECT_FOLLOWUP_TEMPLATE;
        if (!messagingWindowOpen && !templateName) {
          repository.updateFollowUp(followUp.id, {
            status: "BLOCKED",
            error: "APPROVED_TEMPLATE_NOT_CONFIGURED",
          });
          skipped += 1;
          continue;
        }

        if (!repository.claimFollowUp(followUp.id)) {
          skipped += 1;
          continue;
        }
        const claimedFollowUp = repository.getFollowUp(
          followUp.conversation_id
        );
        const latestConversation = repository.getConversation(
          followUp.conversation_id
        );
        if (
          claimedFollowUp?.status !== "FAILED" ||
          claimedFollowUp.error !== "DELIVERY_IN_PROGRESS"
        ) {
          skipped += 1;
          continue;
        }
        if (
          !latestConversation ||
          latestConversation.last_patient_message_at !==
            conversation.last_patient_message_at ||
          latestConversation.status !== "ACTIVE" ||
          latestConversation.consent_status !== "YES" ||
          !latestConversation.follow_up_eligible ||
          latestConversation.handed_over ||
          latestConversation.follow_up_used
        ) {
          repository.completeFollowUpAttempt(followUp.id, {
            status: "CANCELLED",
            cancellation_reason: "ELIGIBILITY_CHANGED",
          });
          skipped += 1;
          continue;
        }

        let delivery;
        if (templateName) {
          delivery = await messagingService.sendTemplate(
            conversation,
            templateName,
            []
          );
        } else {
          delivery = await messagingService.sendText(
            conversation,
            `${excelcareFlow.followUp.message}\n\n${excelcareFlow.followUp.replies.join(" | ")}`,
            { purpose: "follow_up" }
          );
        }

        if (delivery.mocked) {
          repository.completeFollowUpAttempt(followUp.id, {
            status: "BLOCKED",
            error: "MOCK_MODE_NO_MESSAGE_SENT",
          });
          skipped += 1;
          continue;
        }

        if (delivery.status === "FAILED" || delivery.status === "UNKNOWN") {
          const deliveryError = delivery.errorCode || (delivery.status === "UNKNOWN" ? "DELIVERY_OUTCOME_UNKNOWN" : "MESSAGE_SEND_FAILED");
          repository.completeFollowUpAttempt(followUp.id, {
            status: "FAILED",
            error: deliveryError,
          });
          repository.createStaffAlert(conversation.id, "FOLLOWUP_DELIVERY_FAILED", deliveryError);
          repository.logWorkflow(conversation.id, "FOLLOWUP_DELIVERY_FAILED", conversation.state, conversation.state, { error: deliveryError });
          skipped += 1;
          continue;
        }

        repository.completeFollowUpAttempt(followUp.id, {
          status: "SENT",
          sent_at: timestamp(),
        });
        repository.updateConversation(conversation.id, {
          follow_up_used: true,
        });
        processed += 1;
      }
      return { processed, skipped };
    } finally {
      processing = false;
    }
  }

  function start() {
    if (interval) return;
    repository.recoverInterruptedFollowUps(
      new Date(now().getTime() - 5 * 60 * 1000).toISOString()
    );
    void processDue().catch((error) => {
      console.error("WhatsApp follow-up worker failed", {
        name: error.name,
      });
    });
    interval = setInterval(() => {
      void processDue().catch((error) => {
        console.error("WhatsApp follow-up worker failed", {
          name: error.name,
        });
      });
    }, intervalMs);
    interval.unref?.();
  }

  function stop() {
    if (interval) clearInterval(interval);
    interval = null;
  }

  return { schedule, processDue, start, stop };
}
