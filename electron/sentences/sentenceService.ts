import { randomUUID } from "node:crypto";
import { readDB, writeDB } from "../db/jsonDB";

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

    let currentWeek = db.week[db.week.length - 1];
    if (!currentWeek) {
      currentWeek = {
        id: randomUUID(),
        date: new Date().toISOString(),
        sentences: [],
      };
      db.week.push(currentWeek);
    }

    currentWeek.sentences.push(newSentence);
    writeDB(db);

    return newSentence;
  },
};
