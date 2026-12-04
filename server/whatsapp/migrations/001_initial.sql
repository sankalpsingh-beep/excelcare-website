PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS patients (
  id TEXT PRIMARY KEY,
  phone TEXT NOT NULL UNIQUE,
  name TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  patient_id TEXT NOT NULL REFERENCES patients(id),
  phone TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'NEW',
  context TEXT NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'ACTIVE',
  consent_status TEXT NOT NULL DEFAULT 'PENDING',
  follow_up_eligible INTEGER NOT NULL DEFAULT 0 CHECK (follow_up_eligible IN (0, 1)),
  follow_up_used INTEGER NOT NULL DEFAULT 0 CHECK (follow_up_used IN (0, 1)),
  booking_status TEXT NOT NULL DEFAULT 'ENQUIRY_ACTIVE',
  last_patient_message_at TEXT,
  handed_over INTEGER NOT NULL DEFAULT 0 CHECK (handed_over IN (0, 1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_conversations_phone_updated
  ON conversations(phone, updated_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_conversations_one_active_per_phone
  ON conversations(phone) WHERE status = 'ACTIVE';
CREATE INDEX IF NOT EXISTS idx_conversations_state
  ON conversations(state, status);

CREATE TABLE IF NOT EXISTS consent_history (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id),
  consent_status TEXT NOT NULL,
  source TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_consent_history_conversation
  ON consent_history(conversation_id, created_at);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id),
  direction TEXT NOT NULL CHECK (direction IN ('INCOMING', 'OUTGOING')),
  message_type TEXT NOT NULL DEFAULT 'TEXT',
  content TEXT NOT NULL DEFAULT '',
  provider_message_id TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'QUEUED'
    CHECK (status IN ('QUEUED', 'SENT', 'DELIVERED', 'READ', 'FAILED', 'UNKNOWN')),
  error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_messages_conversation_created
  ON messages(conversation_id, created_at);

CREATE TABLE IF NOT EXISTS follow_ups (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL UNIQUE REFERENCES conversations(id),
  consent INTEGER NOT NULL CHECK (consent IN (0, 1)),
  scheduled_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'SENT', 'CANCELLED', 'FAILED', 'BLOCKED')),
  sent_at TEXT,
  cancellation_reason TEXT,
  error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_follow_ups_due
  ON follow_ups(status, scheduled_at);

CREATE TABLE IF NOT EXISTS staff_alerts (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id),
  category TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING',
  created_at TEXT NOT NULL,
  resolved_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_staff_alerts_status_created
  ON staff_alerts(status, created_at);

CREATE TABLE IF NOT EXISTS handovers (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id),
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING'
    CHECK (status IN ('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'RELEASED', 'CANCELLED')),
  assigned_staff TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  resolved_at TEXT
);

CREATE TABLE IF NOT EXISTS reception_notifications (
  id TEXT PRIMARY KEY,
  handover_id TEXT NOT NULL UNIQUE REFERENCES handovers(id) ON DELETE CASCADE,
  channel TEXT NOT NULL DEFAULT 'LOCAL_OUTBOX',
  status TEXT NOT NULL DEFAULT 'PENDING',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_handovers_status_created
  ON handovers(status, created_at);
CREATE INDEX IF NOT EXISTS idx_handovers_conversation
  ON handovers(conversation_id, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_handovers_one_open_per_conversation
  ON handovers(conversation_id)
  WHERE status IN ('PENDING', 'ASSIGNED', 'IN_PROGRESS');

CREATE TABLE IF NOT EXISTS workflow_logs (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id),
  event TEXT NOT NULL,
  previous_state TEXT,
  new_state TEXT,
  metadata TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_workflow_logs_conversation_created
  ON workflow_logs(conversation_id, created_at);

CREATE TABLE IF NOT EXISTS webhook_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  provider_message_id TEXT,
  payload_hash TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'PROCESSING'
    CHECK (status IN ('PROCESSING', 'PROCESSED', 'FAILED')),
  error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_webhook_events_provider_message
  ON webhook_events(provider_message_id);
