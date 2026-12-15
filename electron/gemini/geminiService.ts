import { safeStorage } from "electron";
import { readDB, writeDB } from "../db/jsonDB";

const ENCRYPTED_PREFIX = "enc:";

function hasGeminiKey(): boolean {
  const db = readDB();
  return Boolean(db.geminiKey?.trim());
}

function setGeminiKey(apiKey: string): boolean {
  const trimmed = typeof apiKey === "string" ? apiKey.trim() : "";

  if (!trimmed) {
    return false;
  }

  if (!safeStorage.isEncryptionAvailable()) {
    throw new Error("OS secure encryption is unavailable");
  }

  const db = readDB();
  const encrypted = safeStorage.encryptString(trimmed).toString("base64");
  db.geminiKey = `${ENCRYPTED_PREFIX}${encrypted}`;
  return writeDB(db);
}

function getGeminiKey(): string | null {
  const db = readDB();
  const stored = db.geminiKey?.trim();
  if (!stored) {
    return null;
  }

  if (stored.startsWith(ENCRYPTED_PREFIX)) {
    const buffer = Buffer.from(stored.slice(ENCRYPTED_PREFIX.length), "base64");
    return safeStorage.decryptString(buffer);
  }

  return stored;
}

function removeGeminiKey(): boolean {
  const db = readDB();
  if (!db.geminiKey) {
    return false;
  }

  db.geminiKey = "";
  return writeDB(db);
}

export const GeminiApiService = {
  hasGeminiKey,
  setGeminiKey,
  getGeminiKey,
  removeGeminiKey,
};
