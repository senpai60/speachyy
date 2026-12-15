import { app, ipcMain, safeStorage, BrowserWindow } from "electron";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
const dbPath = path.join(app.getPath("userData"), "speachyy-db.json");
function createDefaultData() {
  return {
    week: [],
    geminiKey: ""
  };
}
function readDB() {
  try {
    if (!fs.existsSync(dbPath)) {
      const initial = createDefaultData();
      fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    const rawData = fs.readFileSync(dbPath, "utf-8");
    const parsed = JSON.parse(rawData);
    return {
      week: Array.isArray(parsed.week) ? parsed.week : [],
      geminiKey: typeof parsed.geminiKey === "string" ? parsed.geminiKey : ""
    };
  } catch (error) {
    console.error("DB Read Error:", error);
    return createDefaultData();
  }
}
function writeDB(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("DB Write Error:", error);
    return false;
  }
}
const MAX_SENTENCES_PER_WEEK = 15;
const DAYS_IN_WEEK = 7;
const createEmptyDailyDots = () => Array(DAYS_IN_WEEK).fill(false);
const getWeekStart = (referenceDate = /* @__PURE__ */ new Date()) => {
  const monday = new Date(referenceDate);
  const day = referenceDate.getDay();
  monday.setDate(referenceDate.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  return monday;
};
const findCurrentWeek = (weeks) => {
  const mondayTime = getWeekStart().getTime();
  return weeks.find((week) => {
    const weekDate = new Date(week.date);
    weekDate.setHours(0, 0, 0, 0);
    return weekDate.getTime() === mondayTime;
  });
};
const getOrCreateCurrentWeek = (db) => {
  let currentWeek = findCurrentWeek(db.week);
  if (!currentWeek) {
    currentWeek = {
      id: randomUUID(),
      date: getWeekStart().toISOString(),
      sentences: []
    };
    db.week.push(currentWeek);
  }
  return currentWeek;
};
const buildSentence = (input, slot) => {
  var _a, _b;
  const normalized = typeof input === "string" ? { text: input } : input;
  const trimmedText = normalized.text.trim();
  if (!trimmedText) {
    throw new Error("Sentence text cannot be empty");
  }
  const contextTag = (_a = normalized.contextTag) == null ? void 0 : _a.trim();
  const linkedArticleTitle = (_b = normalized.linkedArticleTitle) == null ? void 0 : _b.trim();
  return {
    id: randomUUID(),
    slot,
    text: trimmedText,
    words: trimmedText.split(/\s+/),
    ...contextTag ? { contextTag } : {},
    ...linkedArticleTitle ? { linkedArticleTitle } : {},
    dailyDots: createEmptyDailyDots(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
};
const sentenceService = {
  getAllSentences() {
    const db = readDB();
    return db.week.flatMap((week) => week.sentences);
  },
  getCurrentWeek() {
    const db = readDB();
    return findCurrentWeek(db.week) ?? {
      id: randomUUID(),
      date: getWeekStart().toISOString(),
      sentences: []
    };
  },
  getWeekSlots() {
    const currentWeek = this.getCurrentWeek();
    const bySlot = /* @__PURE__ */ new Map();
    currentWeek.sentences.forEach((sentence, index) => {
      const slotNumber = sentence.slot || index + 1;
      bySlot.set(slotNumber, sentence);
    });
    return Array.from({ length: MAX_SENTENCES_PER_WEEK }, (_, index) => {
      var _a;
      const slot = index + 1;
      const saved = bySlot.get(slot);
      if (!saved) {
        return {
          slot,
          text: null,
          dailyDots: createEmptyDailyDots()
        };
      }
      return {
        id: saved.id,
        slot,
        text: saved.text,
        contextTag: saved.contextTag,
        linkedArticleTitle: saved.linkedArticleTitle,
        dailyDots: ((_a = saved.dailyDots) == null ? void 0 : _a.length) === DAYS_IN_WEEK ? saved.dailyDots : createEmptyDailyDots()
      };
    });
  },
  addSentence(input) {
    const db = readDB();
    const currentWeek = getOrCreateCurrentWeek(db);
    if (currentWeek.sentences.length >= MAX_SENTENCES_PER_WEEK) {
      throw new Error("Maximum 15 sentences allowed per week");
    }
    const nextSlot = currentWeek.sentences.length + 1;
    const newSentence = buildSentence(input, nextSlot);
    currentWeek.sentences.push(newSentence);
    writeDB(db);
    return newSentence;
  },
  addBulk(sentences) {
    if (!Array.isArray(sentences)) {
      throw new Error("Batch input must be an array of strings");
    }
    const db = readDB();
    const currentWeek = getOrCreateCurrentWeek(db);
    const prevSentences = currentWeek.sentences;
    const cleanSentences = sentences.map((item) => typeof item === "string" ? item.trim() : "").filter(Boolean);
    if (cleanSentences.length === 0) {
      throw new Error("Provide at least one non-empty sentence");
    }
    const remaining = MAX_SENTENCES_PER_WEEK - prevSentences.length;
    if (cleanSentences.length > remaining) {
      throw new Error(
        remaining <= 0 ? "Maximum 15 sentences allowed per week" : `Only ${remaining} sentence(s) remaining for this week`
      );
    }
    const created = cleanSentences.map(
      (text, index) => buildSentence(text, prevSentences.length + index + 1)
    );
    prevSentences.push(...created);
    writeDB(db);
    return created;
  },
  toggleDailyPractice(sentenceId, dayIndex) {
    if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex >= DAYS_IN_WEEK) {
      throw new Error("dayIndex must be an integer between 0 (Mon) and 6 (Sun)");
    }
    const db = readDB();
    for (const week of db.week) {
      const target = week.sentences.find((sentence) => sentence.id === sentenceId);
      if (target) {
        if (!Array.isArray(target.dailyDots) || target.dailyDots.length !== DAYS_IN_WEEK) {
          target.dailyDots = createEmptyDailyDots();
        }
        target.dailyDots[dayIndex] = !target.dailyDots[dayIndex];
        writeDB(db);
        return target;
      }
    }
    throw new Error(`Sentence not found: ${sentenceId}`);
  }
};
const SENTENCE_CHANNELS = {
  getAll: "sentences:getAll",
  getCurrentWeek: "sentences:getCurrentWeek",
  getWeekSlots: "sentences:getWeekSlots",
  add: "sentences:add",
  addBulk: "sentences:addBulk",
  toggleDailyPractice: "sentences:toggleDailyPractice"
};
function registerSentenceIpc() {
  ipcMain.handle(SENTENCE_CHANNELS.getAll, () => sentenceService.getAllSentences());
  ipcMain.handle(
    SENTENCE_CHANNELS.getCurrentWeek,
    () => sentenceService.getCurrentWeek()
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.getWeekSlots,
    () => sentenceService.getWeekSlots()
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.add,
    (_event, input) => sentenceService.addSentence(input)
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.addBulk,
    (_event, sentences) => sentenceService.addBulk(sentences)
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.toggleDailyPractice,
    (_event, sentenceId, dayIndex) => sentenceService.toggleDailyPractice(sentenceId, dayIndex)
  );
}
const ENCRYPTED_PREFIX = "enc:";
function hasGeminiKey() {
  var _a;
  const db = readDB();
  return Boolean((_a = db.geminiKey) == null ? void 0 : _a.trim());
}
function setGeminiKey(apiKey) {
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
function getGeminiKey() {
  var _a;
  const db = readDB();
  const stored = (_a = db.geminiKey) == null ? void 0 : _a.trim();
  if (!stored) {
    return null;
  }
  if (stored.startsWith(ENCRYPTED_PREFIX)) {
    const buffer = Buffer.from(stored.slice(ENCRYPTED_PREFIX.length), "base64");
    return safeStorage.decryptString(buffer);
  }
  return stored;
}
function removeGeminiKey() {
  const db = readDB();
  if (!db.geminiKey) {
    return false;
  }
  db.geminiKey = "";
  return writeDB(db);
}
const GeminiApiService = {
  hasGeminiKey,
  setGeminiKey,
  getGeminiKey,
  removeGeminiKey
};
const GEMINI_CHANNELS = {
  setApiKey: "gemini:setApiKey",
  checkApiKey: "gemini:checkApiKey",
  removeApiKey: "gemini:removeApiKey"
};
function registerGeminiIpc() {
  ipcMain.handle(
    GEMINI_CHANNELS.setApiKey,
    (_event, apiKey) => GeminiApiService.setGeminiKey(apiKey)
  );
  ipcMain.handle(
    GEMINI_CHANNELS.checkApiKey,
    () => GeminiApiService.hasGeminiKey()
  );
  ipcMain.handle(
    GEMINI_CHANNELS.removeApiKey,
    () => GeminiApiService.removeGeminiKey()
  );
}
const __dirname$1 = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname$1, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
let win;
function createWindow() {
  win = new BrowserWindow({
    icon: path.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
    webPreferences: {
      preload: path.join(__dirname$1, "preload.mjs")
    }
  });
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(RENDERER_DIST, "index.html"));
  }
}
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
    win = null;
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.whenReady().then(() => {
  registerSentenceIpc();
  registerGeminiIpc();
  createWindow();
});
export {
  MAIN_DIST,
  RENDERER_DIST,
  VITE_DEV_SERVER_URL
};
