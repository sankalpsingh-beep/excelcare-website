import { createId, timestamp } from "../db.js";

function parseConversation(row) {
  if (!row) return null;

  return {
    ...row,
    context: JSON.parse(row.context),
    follow_up_eligible: Boolean(row.follow_up_eligible),
    follow_up_used: Boolean(row.follow_up_used),
    handed_over: Boolean(row.handed_over),
  };
}

export class WhatsAppRepository {
  constructor(database) {
    this.database = database;
  }

  findOrCreateConversation(phone, name = null) {
    const now = timestamp();
    this.database.exec("BEGIN IMMEDIATE");
    try {
      let patient = this.database
        .prepare("SELECT id FROM patients WHERE phone = ?")
        .get(phone);

      if (!patient) {
        patient = { id: createId() };
        this.database
          .prepare(
            `INSERT INTO patients (id, phone, name, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?)`
          )
          .run(patient.id, phone, name, now, now);
      } else if (name) {
        this.database
          .prepare("UPDATE patients SET name = ?, updated_at = ? WHERE id = ?")
          .run(name, now, patient.id);
      }

      let conversation = this.database
        .prepare(
          "SELECT * FROM conversations WHERE phone = ? AND status = 'ACTIVE'"
        )
        .get(phone);

      if (!conversation) {
        conversation = {
          id: createId(),
          patient_id: patient.id,
          phone,
          state: "NEW",
          context: "{}",
          status: "ACTIVE",
          consent_status: "PENDING",
          follow_up_eligible: 0,
          follow_up_used: 0,
          last_patient_message_at: null,
          handed_over: 0,
          created_at: now,
          updated_at: now,
        };
        this.database
          .prepare(
            `INSERT INTO conversations (
              id, patient_id, phone, state, context, status, consent_status,
              follow_up_eligible, follow_up_used, last_patient_message_at,
              handed_over, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            conversation.id,
            conversation.patient_id,
            conversation.phone,
            conversation.state,
            conversation.context,
            conversation.status,
            conversation.consent_status,
            conversation.follow_up_eligible,
            conversation.follow_up_used,
            conversation.last_patient_message_at,
            conversation.handed_over,
            conversation.created_at,
            conversation.updated_at
          );
      }

      this.database.exec("COMMIT");
      return parseConversation(conversation);
    } catch (error) {
      this.database.exec("ROLLBACK");
      throw error;
    }
  }

  getConversation(id) {
    return parseConversation(
      this.database
        .prepare("SELECT * FROM conversations WHERE id = ?")
        .get(id)
    );
  }

  getActiveConversationByPhone(phone) {
    return parseConversation(
      this.database
        .prepare(
          "SELECT * FROM conversations WHERE phone = ? AND status = 'ACTIVE'"
        )
        .get(phone)
    );
  }

  listConversations({ limit = 50, offset = 0 } = {}) {
    return this.database
      .prepare(
        "SELECT * FROM conversations ORDER BY updated_at DESC LIMIT ? OFFSET ?"
      )
      .all(limit, offset)
      .map(parseConversation);
  }

  updateConversation(id, updates) {
    const current = this.getConversation(id);
    if (!current) return null;
    const next = { ...current, ...updates, updated_at: timestamp() };

    this.database
      .prepare(
        `UPDATE conversations SET state = ?, context = ?, status = ?,
          consent_status = ?, follow_up_eligible = ?, follow_up_used = ?,
          last_patient_message_at = ?, handed_over = ?, booking_status = ?, updated_at = ?
         WHERE id = ?`
      )
      .run(
        next.state,
        JSON.stringify(next.context),
        next.status,
        next.consent_status,
        Number(next.follow_up_eligible),
        Number(next.follow_up_used),
        next.last_patient_message_at,
        Number(next.handed_over),
        next.booking_status || "ENQUIRY_ACTIVE",
        next.updated_at,
        id
      );
    return this.getConversation(id);
  }

  addMessage({
    conversationId,
    direction,
    content,
    messageType = "TEXT",
    providerMessageId = null,
    status = direction === "INCOMING" ? "DELIVERED" : "QUEUED",
    error = null,
  }) {
    const id = createId();
    const now = timestamp();
    this.database
      .prepare(
        `INSERT INTO messages (
          id, conversation_id, direction, message_type, content,
          provider_message_id, status, error, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        conversationId,
        direction,
        messageType,
        content,
        providerMessageId,
        status,
        error,
        now,
        now
      );
    return this.getMessage(id);
  }

  getMessage(id) {
    return this.database.prepare("SELECT * FROM messages WHERE id = ?").get(id);
  }

  getMessageByProviderId(providerMessageId) {
    return this.database
      .prepare("SELECT * FROM messages WHERE provider_message_id = ?")
      .get(providerMessageId);
  }

  updateMessageStatus(providerMessageId, status, error = null) {
    const now = timestamp();
    const result = this.database
      .prepare(
        "UPDATE messages SET status = ?, error = ?, updated_at = ? WHERE provider_message_id = ?"
      )
      .run(status, error, now, providerMessageId);
    return result.changes > 0;
  }

  updateMessageById(id, { status, providerMessageId = null, error = null }) {
    const now = timestamp();
    this.database
      .prepare(
        `UPDATE messages SET status = ?, provider_message_id = COALESCE(?, provider_message_id),
          error = ?, updated_at = ? WHERE id = ?`
      )
      .run(status, providerMessageId, error, now, id);
    return this.getMessage(id);
  }

  listMessages(conversationId, { limit = 100, offset = 0 } = {}) {
    return this.database
      .prepare(
        "SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at LIMIT ? OFFSET ?"
      )
      .all(conversationId, limit, offset);
  }

  logWorkflow(conversationId, event, previousState, newState, metadata = {}) {
    this.database
      .prepare(
        `INSERT INTO workflow_logs (
          id, conversation_id, event, previous_state, new_state, metadata, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        createId(),
        conversationId,
        event,
        previousState,
        newState,
        JSON.stringify(metadata),
        timestamp()
      );
  }

  recordConsent(conversationId, consentStatus, source = "PATIENT_MESSAGE") {
    this.database.prepare(`INSERT INTO consent_history (id, conversation_id, consent_status, source, created_at)
      VALUES (?, ?, ?, ?, ?)`).run(createId(), conversationId, consentStatus, source, timestamp());
  }

  listConsentHistory(conversationId) {
    return this.database.prepare("SELECT * FROM consent_history WHERE conversation_id = ? ORDER BY created_at").all(conversationId);
  }

  listWorkflowLogs(conversationId) {
    return this.database
      .prepare(
        "SELECT * FROM workflow_logs WHERE conversation_id = ? ORDER BY created_at"
      )
      .all(conversationId)
      .map((row) => ({ ...row, metadata: JSON.parse(row.metadata) }));
  }

  reserveWebhookEvent({ eventType, providerMessageId, payloadHash }) {
    const now = timestamp();
    const result = this.database
      .prepare(
        `INSERT INTO webhook_events (
          id, event_type, provider_message_id, payload_hash, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, 'PROCESSING', ?, ?)
        ON CONFLICT(payload_hash) DO UPDATE SET status = 'PROCESSING', error = NULL,
          updated_at = excluded.updated_at WHERE webhook_events.status = 'FAILED'`
      )
      .run(
        createId(),
        eventType,
        providerMessageId,
        payloadHash,
        now,
        now
      );
    return result.changes === 1;
  }

  finishWebhookEvent(payloadHash, error = null) {
    this.database
      .prepare(
        `UPDATE webhook_events SET status = ?, error = ?, updated_at = ?
         WHERE payload_hash = ?`
      )
      .run(error ? "FAILED" : "PROCESSED", error, timestamp(), payloadHash);
  }

  scheduleFollowUp(conversationId, scheduledAt) {
    const now = timestamp();
    const existing = this.database
      .prepare("SELECT * FROM follow_ups WHERE conversation_id = ?")
      .get(conversationId);

    if (!existing) {
      this.database
        .prepare(
          `INSERT INTO follow_ups (
            id, conversation_id, consent, scheduled_at, status, created_at, updated_at
          ) VALUES (?, ?, 1, ?, 'PENDING', ?, ?)`
        )
        .run(createId(), conversationId, scheduledAt, now, now);
    } else if (
      existing.status === "PENDING" ||
      (existing.status === "CANCELLED" &&
        existing.cancellation_reason === "PATIENT_REPLY" &&
        existing.error !== "DELIVERY_IN_PROGRESS")
    ) {
      this.database
        .prepare(
          `UPDATE follow_ups SET scheduled_at = ?, status = 'PENDING',
            cancellation_reason = NULL, updated_at = ? WHERE id = ?`
        )
        .run(scheduledAt, now, existing.id);
    }
  }

  cancelFollowUp(conversationId, reason) {
    this.database
      .prepare(
        `UPDATE follow_ups SET status = 'CANCELLED', cancellation_reason = ?,
          updated_at = ? WHERE conversation_id = ? AND (
            status = 'PENDING' OR (status = 'FAILED' AND error = 'DELIVERY_IN_PROGRESS')
          )`
      )
      .run(reason, timestamp(), conversationId);
  }

  getFollowUp(conversationId) {
    return this.database
      .prepare("SELECT * FROM follow_ups WHERE conversation_id = ?")
      .get(conversationId);
  }

  listFollowUps(status = null, limit = 100) {
    if (status) {
      return this.database
        .prepare(
          "SELECT * FROM follow_ups WHERE status = ? ORDER BY scheduled_at LIMIT ?"
        )
        .all(status, limit);
    }
    return this.database
      .prepare("SELECT * FROM follow_ups ORDER BY scheduled_at LIMIT ?")
      .all(limit);
  }

  getDueFollowUps(now) {
    return this.database
      .prepare(
        "SELECT * FROM follow_ups WHERE status = 'PENDING' AND scheduled_at <= ? ORDER BY scheduled_at"
      )
      .all(now);
  }

  claimFollowUp(id) {
    const result = this.database
      .prepare(
        `UPDATE follow_ups SET status = 'FAILED', error = 'DELIVERY_IN_PROGRESS',
          updated_at = ? WHERE id = ? AND status = 'PENDING'`
      )
      .run(timestamp(), id);
    return result.changes === 1;
  }

  completeFollowUpAttempt(id, updates) {
    const now = timestamp();
    const result = this.database
      .prepare(
        `UPDATE follow_ups SET scheduled_at = COALESCE(?, scheduled_at),
          status = ?, sent_at = COALESCE(?, sent_at),
          cancellation_reason = ?, error = ?, updated_at = ?
         WHERE id = ? AND status = 'FAILED' AND error = 'DELIVERY_IN_PROGRESS'`
      )
      .run(
        updates.scheduled_at || null,
        updates.status,
        updates.sent_at || null,
        updates.cancellation_reason || null,
        updates.error || null,
        now,
        id
      );
    return result.changes === 1;
  }

  recoverInterruptedFollowUps(cutoff) {
    return this.database
      .prepare(
        `UPDATE follow_ups SET error = 'DELIVERY_OUTCOME_UNKNOWN_AFTER_RESTART',
          updated_at = ? WHERE status = 'FAILED' AND error = 'DELIVERY_IN_PROGRESS'
          AND updated_at <= ?`
      )
      .run(timestamp(), cutoff).changes;
  }

  updateFollowUp(id, updates) {
    const current = this.database
      .prepare("SELECT * FROM follow_ups WHERE id = ?")
      .get(id);
    if (!current) return null;

    const next = { ...current, ...updates, updated_at: timestamp() };
    this.database
      .prepare(
        `UPDATE follow_ups SET scheduled_at = ?, status = ?, sent_at = ?,
          cancellation_reason = ?, error = ?, updated_at = ? WHERE id = ?`
      )
      .run(
        next.scheduled_at,
        next.status,
        next.sent_at,
        next.cancellation_reason,
        next.error,
        next.updated_at,
        id
      );
    return this.database.prepare("SELECT * FROM follow_ups WHERE id = ?").get(id);
  }

  createHandover(conversationId, reason) {
    const existing = this.database
      .prepare(
        "SELECT * FROM handovers WHERE conversation_id = ? AND status IN ('PENDING', 'ASSIGNED', 'IN_PROGRESS') ORDER BY created_at DESC LIMIT 1"
      )
      .get(conversationId);
    if (existing) return existing;

    const id = createId();
    const now = timestamp();
    this.database
      .prepare(
        `INSERT INTO handovers (
          id, conversation_id, reason, status, created_at, updated_at
        ) VALUES (?, ?, ?, 'PENDING', ?, ?)`
      )
      .run(id, conversationId, reason, now, now);
    return this.getHandover(id);
  }

  getHandover(id) {
    const handover = this.database.prepare("SELECT * FROM handovers WHERE id = ?").get(id);
    if (!handover) return null;
    const now = timestamp();
    this.database.prepare(`INSERT OR IGNORE INTO reception_notifications
      (id, handover_id, channel, status, created_at, updated_at)
      VALUES (?, ?, 'LOCAL_OUTBOX', 'PENDING', ?, ?)`)
      .run(createId(), id, now, now);
    return { ...handover, notification: this.getReceptionNotification(id) };
  }

  getReceptionNotification(handoverId) {
    return this.database.prepare("SELECT * FROM reception_notifications WHERE handover_id = ?").get(handoverId) || null;
  }

  listReceptionOutbox(limit = 100) {
    return this.database.prepare(`SELECT n.*, h.conversation_id, h.reason,
      h.status AS handover_status, h.created_at AS handover_created_at
      FROM reception_notifications n JOIN handovers h ON h.id = n.handover_id
      ORDER BY n.created_at DESC LIMIT ?`).all(limit);
  }

  createStaffAlert(conversationId, category, message) {
    const id = createId();
    this.database.prepare(`INSERT INTO staff_alerts (id, conversation_id, category, message, status, created_at)
      VALUES (?, ?, ?, ?, 'PENDING', ?)`).run(id, conversationId, category, message, timestamp());
    return this.database.prepare("SELECT * FROM staff_alerts WHERE id = ?").get(id);
  }

  listStaffAlerts(status = null, limit = 100) {
    return status
      ? this.database.prepare("SELECT * FROM staff_alerts WHERE status = ? ORDER BY created_at DESC LIMIT ?").all(status, limit)
      : this.database.prepare("SELECT * FROM staff_alerts ORDER BY created_at DESC LIMIT ?").all(limit);
  }

  getOpenHandover(conversationId) {
    return this.database
      .prepare(
        "SELECT * FROM handovers WHERE conversation_id = ? AND status IN ('PENDING', 'ASSIGNED', 'IN_PROGRESS') ORDER BY created_at DESC LIMIT 1"
      )
      .get(conversationId);
  }

  listHandovers(status = null, limit = 100) {
    if (status) {
      return this.database
        .prepare("SELECT * FROM handovers WHERE status = ? ORDER BY created_at DESC LIMIT ?")
        .all(status, limit);
    }
    return this.database
      .prepare("SELECT * FROM handovers ORDER BY created_at DESC LIMIT ?")
      .all(limit);
  }

  updateHandover(id, status, assignedStaff = null) {
    const now = timestamp();
    const resolvedAt = ["RESOLVED", "CANCELLED"].includes(status) ? now : null;
    const result = this.database
      .prepare(
        `UPDATE handovers SET status = ?, assigned_staff = COALESCE(?, assigned_staff),
          updated_at = ?, resolved_at = COALESCE(?, resolved_at) WHERE id = ?`
      )
      .run(status, assignedStaff, now, resolvedAt, id);
    return result.changes ? this.getHandover(id) : null;
  }
}
