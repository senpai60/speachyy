interface Sentence {
  id: string;
  slot: number;
  text: string;
  words: string[];
  contextTag?: string;
  linkedArticleTitle?: string;
  dailyDots: boolean[];
  createdAt: string;
}

interface WeekSentenceSlot {
  id?: string;
  slot: number;
  text: string | null;
  contextTag?: string;
  linkedArticleTitle?: string;
  dailyDots: boolean[];
}

interface AddSentenceInput {
  text: string;
  contextTag?: string;
  linkedArticleTitle?: string;
}

interface Week {
  id: string;
  date: string;
  sentences: Sentence[];
}

interface DBData {
  week: Week[];
  geminiKey: string;
}

interface SentenceApi {
  getAllSentences: () => Promise<Sentence[]>;
  getCurrentWeek: () => Promise<Week>;
  getWeekSlots: () => Promise<WeekSentenceSlot[]>;
  addSentence: (input: AddSentenceInput | string) => Promise<Sentence>;
  addBulk: (sentences: string[]) => Promise<Sentence[]>;
  toggleDailyPractice: (
    sentenceId: string,
    dayIndex: number,
  ) => Promise<Sentence>;
}

interface GeminiApi {
  setApiKey: (apiKey: string) => Promise<boolean>;
  checkApiKey: () => Promise<boolean>;
  removeApiKey: () => Promise<boolean>;
}
