import { ipcRenderer, contextBridge } from 'electron'

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, ...omit] = args
    return ipcRenderer.off(channel, ...omit)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },

  // You can expose other APIs you need here.
})

contextBridge.exposeInMainWorld('sentenceApi', {
  getAllSentences: () => ipcRenderer.invoke('sentences:getAll'),
  getCurrentWeek: () => ipcRenderer.invoke('sentences:getCurrentWeek'),
  getWeekSlots: () => ipcRenderer.invoke('sentences:getWeekSlots'),
  addSentence: (input: AddSentenceInput | string) =>
    ipcRenderer.invoke('sentences:add', input),
  addBulk: (sentences: string[]) =>
    ipcRenderer.invoke('sentences:addBulk', sentences),
  toggleDailyPractice: (sentenceId: string, dayIndex: number) =>
    ipcRenderer.invoke('sentences:toggleDailyPractice', sentenceId, dayIndex),
} satisfies SentenceApi)

contextBridge.exposeInMainWorld('geminiApi', {
  setApiKey: (apiKey: string) => ipcRenderer.invoke('gemini:setApiKey', apiKey),
  checkApiKey: () => ipcRenderer.invoke('gemini:checkApiKey'),
  removeApiKey: () => ipcRenderer.invoke('gemini:removeApiKey'),
} satisfies GeminiApi)
