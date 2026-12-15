import { ipcMain } from "electron";
import { GeminiApiService } from "./geminiService";

export const GEMINI_CHANNELS = {
  setApiKey: "gemini:setApiKey",
  checkApiKey: "gemini:checkApiKey",
  removeApiKey: "gemini:removeApiKey",
} as const;

export function registerGeminiIpc() {
  ipcMain.handle(GEMINI_CHANNELS.setApiKey, (_event, apiKey: string) =>
    GeminiApiService.setGeminiKey(apiKey),
  );
  ipcMain.handle(GEMINI_CHANNELS.checkApiKey, () =>
    GeminiApiService.hasGeminiKey(),
  );
  ipcMain.handle(GEMINI_CHANNELS.removeApiKey, () =>
    GeminiApiService.removeGeminiKey(),
  );
}
