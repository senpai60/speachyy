import { randomUUID } from "node:crypto";
import { readDB, writeDB } from "../db/jsonDB";

const getWeekStart = (referenceDate = new Date()): Date => {
  const monday = new Date(referenceDate);
  const day = referenceDate.getDay();

  monday.setDate(referenceDate.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  return monday;
};

const getCurrentWeek = (weeks: Week[]): Week | undefined => {
  const mondayTime = getWeekStart().getTime();

  return weeks.find((week) => {
    const weekDate = new Date(week.date);
    weekDate.setHours(0, 0, 0, 0);

    return weekDate.getTime() === mondayTime;
  });
};

const getOrCreateCurrentWeek = (db: DBData): Week => {
  let currentWeek = getCurrentWeek(db.week);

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

export const sentenceService = {
  getAllSentences(): Sentence[] {
    const db = readDB();
    return db.week.flatMap((week) => week.sentences);
  },

  addSentence(sentence: string): Sentence {
    const db = readDB();
    const trimmed = sentence.trim();

    const newSentence: Sentence = {
      id: randomUUID(),
      title: trimmed,
      words: trimmed ? trimmed.split(/\s+/) : [],
      createdAt: new Date().toISOString(),
    };

    const currentWeek = getOrCreateCurrentWeek(db);
    currentWeek.sentences.push(newSentence);
    writeDB(db);

    return newSentence;
  },

  addBulk(sentences: Sentence[]): Sentence[] {
    const db = readDB();
    const currentWeek = getOrCreateCurrentWeek(db);
    const prevSentences = currentWeek.sentences;
    if (prevSentences.length >= 15) {
      throw Error("Maximum 15 sentences allowed per week");
    }

    prevSentences.push(...sentences);
    writeDB(db);
    return sentences;
  },
};
