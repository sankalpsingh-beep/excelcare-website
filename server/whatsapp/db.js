import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));
const defaultDatabasePath = path.resolve(
  moduleDirectory,
  "../data/whatsapp.sqlite"
);

export function createDatabase(databasePath = defaultDatabasePath) {
  if (databasePath !== ":memory:") {
    mkdirSync(path.dirname(databasePath), { recursive: true });
  }

  const database = new DatabaseSync(databasePath);
  database.exec("PRAGMA foreign_keys = ON;");
  database.exec(
    readFileSync(
      path.join(moduleDirectory, "migrations", "001_initial.sql"),
      "utf8"
    )
  );
  const conversationColumns = database.prepare("PRAGMA table_info(conversations)").all();
  if (!conversationColumns.some(({ name }) => name === "booking_status")) {
    database.exec("ALTER TABLE conversations ADD COLUMN booking_status TEXT NOT NULL DEFAULT 'ENQUIRY_ACTIVE'");
  }
  return database;
}

let defaultDatabase;

export function getDatabase() {
  if (!defaultDatabase) {
    defaultDatabase = createDatabase(
      process.env.WHATSAPP_DB_PATH || defaultDatabasePath
    );
  }
  return defaultDatabase;
}

export function createId() {
  return randomUUID();
}

export function timestamp() {
  return new Date().toISOString();
}
