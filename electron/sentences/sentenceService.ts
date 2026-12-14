import { randomUUID } from "node:crypto";
import { readDB, writeDB } from "../db/jsonDB";

const MAX_SENTENCES_PER_WEEK = 15;
const DAYS_IN_WEEK = 7;

const createEmptyDailyDots = (): boolean[] => Array<boolean>(DAYS_IN_WEEK).fill(false);

const getWeekStart = (referenceDate = new Date()): Date => {
  const monday = new Date(referenceDate);
  const day = referenceDate.getDay();

  monday.setDate(referenceDate.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  return monday;
};

const findCurrentWeek = (weeks: Week[]): Week | undefined => {
  const mondayTime = getWeekStart().getTime();

  return weeks.find((week) => {
    const weekDate = new Date(week.date);
    weekDate.setHours(0, 0, 0, 0);

    return weekDate.getTime() === mondayTime;
  });
};

const getOrCreateCurrentWeek = (db: DBData): Week => {
  let currentWeek = findCurrentWeek(db.week);

  if (!currentWeek) {
    currentWeek = {
      id: randomUUID(),
      date: getWeekStart().toISOString(),
      sentences: [],
    };
    db.week.push(currentWeek);
  }

  return currentWeek;
};

const buildSentence = (input: AddSentenceInput | string, slot: number): Sentence => {
  const normalized: AddSentenceInput =
    typeof input === "string" ? { text: input } : input;
  const trimmedText = normalized.text.trim();

  if (!trimmedText) {
    throw new Error("Sentence text cannot be empty");
  }

  const contextTag = normalized.contextTag?.trim();
  const linkedArticleTitle = normalized.linkedArticleTitle?.trim();

  return {
    id: randomUUID(),
    slot,
    text: trimmedText,
    words: trimmedText.split(/\s+/),
    ...(contextTag ? { contextTag } : {}),
    ...(linkedArticleTitle ? { linkedArticleTitle } : {}),
    dailyDots: createEmptyDailyDots(),
    createdAt: new Date().toISOString(),
  };
};

export const sentenceService = {
  getAllSentences(): Sentence[] {
    const db = readDB();
    return db.week.flatMap((week) => week.sentences);
  },

  getCurrentWeek(): Week {
    const db = readDB();
    return (
      findCurrentWeek(db.week) ?? {
        id: randomUUID(),
        date: getWeekStart().toISOString(),
        sentences: [],
      }
    );
  },

  getWeekSlots(): WeekSentenceSlot[] {
    const currentWeek = this.getCurrentWeek();
    const bySlot = new Map<number, Sentence>();

    currentWeek.sentences.forEach((sentence, index) => {
      const slotNumber = sentence.slot || index + 1;
      bySlot.set(slotNumber, sentence);
    });

    return Array.from({ length: MAX_SENTENCES_PER_WEEK }, (_, index) => {
      const slot = index + 1;
      const saved = bySlot.get(slot);

      if (!saved) {
        return {
          slot,
          text: null,
          dailyDots: createEmptyDailyDots(),
        };
      }

      return {
        id: saved.id,
        slot,
        text: saved.text,
        contextTag: saved.contextTag,
        linkedArticleTitle: saved.linkedArticleTitle,
        dailyDots:
          saved.dailyDots?.length === DAYS_IN_WEEK
            ? saved.dailyDots
            : createEmptyDailyDots(),
      };
    });
  },

  addSentence(input: AddSentenceInput | string): Sentence {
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

  addBulk(sentences: string[]): Sentence[] {
    if (!Array.isArray(sentences)) {
      throw new Error("Batch input must be an array of strings");
    }

    const db = readDB();
    const currentWeek = getOrCreateCurrentWeek(db);
    const prevSentences = currentWeek.sentences;

    const cleanSentences = sentences
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);

    if (cleanSentences.length === 0) {
      throw new Error("Provide at least one non-empty sentence");
    }

    const remaining = MAX_SENTENCES_PER_WEEK - prevSentences.length;
    if (cleanSentences.length > remaining) {
      throw new Error(
        remaining <= 0
          ? "Maximum 15 sentences allowed per week"
          : `Only ${remaining} sentence(s) remaining for this week`
      );
    }

    const created = cleanSentences.map((text, index) =>
      buildSentence(text, prevSentences.length + index + 1)
    );

    prevSentences.push(...created);
    writeDB(db);

    return created;
  },

  toggleDailyPractice(sentenceId: string, dayIndex: number): Sentence {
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
  },
};
