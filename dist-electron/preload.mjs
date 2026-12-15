"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  }
  // You can expose other APIs you need here.
});
electron.contextBridge.exposeInMainWorld("sentenceApi", {
  getAllSentences: () => electron.ipcRenderer.invoke("sentences:getAll"),
  getCurrentWeek: () => electron.ipcRenderer.invoke("sentences:getCurrentWeek"),
  getWeekSlots: () => electron.ipcRenderer.invoke("sentences:getWeekSlots"),
  addSentence: (input) => electron.ipcRenderer.invoke("sentences:add", input),
  addBulk: (sentences) => electron.ipcRenderer.invoke("sentences:addBulk", sentences),
  toggleDailyPractice: (sentenceId, dayIndex) => electron.ipcRenderer.invoke("sentences:toggleDailyPractice", sentenceId, dayIndex)
});
electron.contextBridge.exposeInMainWorld("geminiApi", {
  setApiKey: (apiKey) => electron.ipcRenderer.invoke("gemini:setApiKey", apiKey),
  checkApiKey: () => electron.ipcRenderer.invoke("gemini:checkApiKey"),
  removeApiKey: () => electron.ipcRenderer.invoke("gemini:removeApiKey")
});
