import { MOCK_SENTENCE_SLOTS } from '../data/mockWeekData'

const MAX_SENTENCES = 15
const DAYS_IN_WEEK = 7

// Browser-only fallback when running outside Electron (no preload bridge)
let fallbackSentences: Sentence[] = MOCK_SENTENCE_SLOTS.filter(
  (item): item is WeekSentenceSlot & { text: string } => item.text !== null
).map((item) => ({
  id: `mock-${item.slot}`,
  slot: item.slot,
  text: item.text,
  words: item.text.split(/\s+/),
  contextTag: item.contextTag,
  linkedArticleTitle: item.linkedArticleTitle,
  dailyDots: [...item.dailyDots],
  createdAt: new Date().toISOString(),
}))

function getBrowserApi(): SentenceApi {
  const buildSlots = (): WeekSentenceSlot[] => {
    const bySlot = new Map(fallbackSentences.map((s) => [s.slot, s]))
    return Array.from({ length: MAX_SENTENCES }, (_, idx) => {
      const slot = idx + 1
      const item = bySlot.get(slot)
      if (!item) {
        return { slot, text: null, dailyDots: Array<boolean>(DAYS_IN_WEEK).fill(false) }
      }
      return {
        id: item.id,
        slot: item.slot,
        text: item.text,
        contextTag: item.contextTag,
        linkedArticleTitle: item.linkedArticleTitle,
        dailyDots: [...item.dailyDots],
      }
    })
  }

  return {
    async getAllSentences() {
      return [...fallbackSentences]
    },
    async getCurrentWeek() {
      return {
        id: 'mock-week',
        date: new Date().toISOString(),
        sentences: [...fallbackSentences],
      }
    },
    async getWeekSlots() {
      return buildSlots()
    },
    async addSentence(input) {
      if (fallbackSentences.length >= MAX_SENTENCES) {
        throw new Error('Maximum 15 sentences allowed per week')
      }
      const normalized = typeof input === 'string' ? { text: input } : input
      const trimmed = normalized.text.trim()
      if (!trimmed) {
        throw new Error('Sentence text cannot be empty')
      }
      const created: Sentence = {
        id: crypto.randomUUID(),
        slot: fallbackSentences.length + 1,
        text: trimmed,
        words: trimmed.split(/\s+/),
        contextTag: normalized.contextTag,
        linkedArticleTitle: normalized.linkedArticleTitle,
        dailyDots: Array<boolean>(DAYS_IN_WEEK).fill(false),
        createdAt: new Date().toISOString(),
      }
      fallbackSentences = [...fallbackSentences, created]
      return created
    },
    async addBulk(sentences: string[]) {
      const clean = sentences
        .map((item) => item.trim())
        .filter((item) => item.length > 0)

      const remaining = MAX_SENTENCES - fallbackSentences.length
      if (clean.length > remaining) {
        throw new Error(
          remaining <= 0
            ? 'Maximum 15 sentences allowed per week'
            : `Only ${remaining} sentence(s) remaining for this week`
        )
      }

      const created = clean.map((trimmed, idx) => ({
        id: crypto.randomUUID(),
        slot: fallbackSentences.length + idx + 1,
        text: trimmed,
        words: trimmed.split(/\s+/),
        dailyDots: Array<boolean>(DAYS_IN_WEEK).fill(false),
        createdAt: new Date().toISOString(),
      }))

      fallbackSentences = [...fallbackSentences, ...created]
      return created
    },
    async toggleDailyPractice(sentenceId, dayIndex) {
      let updated: Sentence | undefined
      fallbackSentences = fallbackSentences.map((s) => {
        if (s.id !== sentenceId) return s
        const nextDots = [...s.dailyDots]
        nextDots[dayIndex] = !nextDots[dayIndex]
        updated = { ...s, dailyDots: nextDots }
        return updated
      })
      if (!updated) {
        throw new Error(`Sentence not found: ${sentenceId}`)
      }
      return updated
    },
  }
}

function getApi(): SentenceApi {
  if (typeof window !== 'undefined' && window.sentenceApi) {
    return window.sentenceApi
  }
  return getBrowserApi()
}

export const sentenceClient = {
  getCurrentWeek: () => getApi().getCurrentWeek(),
  getWeekSlots: () => getApi().getWeekSlots(),
  addSentence: (input: AddSentenceInput | string) => getApi().addSentence(input),
  addBulk: (sentences: string[]) => getApi().addBulk(sentences),
  toggleDailyPractice: (sentenceId: string, dayIndex: number) =>
    getApi().toggleDailyPractice(sentenceId, dayIndex),
}
