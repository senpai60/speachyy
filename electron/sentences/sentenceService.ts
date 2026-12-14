import { readDB, writeDB } from "../db/jsonDB";

export const sentenceServic = {
  getAllSentences(): Sentence[] {
    const db = readDB();
    return db.week.sentences;
  },
};
