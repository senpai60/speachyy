import { ipcMain } from "electron";
import { sentenceService } from "./sentenceService";

export const SENTENCE_CHANNELS = {
  getAll: "sentences:getAll",
  getCurrentWeek: "sentences:getCurrentWeek",
  getWeekSlots: "sentences:getWeekSlots",
  add: "sentences:add",
  addBulk: "sentences:addBulk",
  toggleDailyPractice: "sentences:toggleDailyPractice",
} as const;

export function registerSentenceIpc() {
  ipcMain.handle(SENTENCE_CHANNELS.getAll, () => sentenceService.getAllSentences());
  ipcMain.handle(SENTENCE_CHANNELS.getCurrentWeek, () =>
    sentenceService.getCurrentWeek()
  );
  ipcMain.handle(SENTENCE_CHANNELS.getWeekSlots, () =>
    sentenceService.getWeekSlots()
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.add,
    (_event, input: AddSentenceInput | string) => sentenceService.addSentence(input)
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.addBulk,
    (_event, sentences: string[]) => sentenceService.addBulk(sentences)
  );
  ipcMain.handle(
    SENTENCE_CHANNELS.toggleDailyPractice,
    (_event, sentenceId: string, dayIndex: number) =>
      sentenceService.toggleDailyPractice(sentenceId, dayIndex)
  );
}
