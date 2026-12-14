export interface WeekSentenceSlot {
  id?: string
  slot: number
  text: string | null
  contextTag?: string
  linkedArticleTitle?: string
  dailyDots: boolean[] // Mon..Sun visual cadence placeholders
}

export const WEEK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export const MOCK_WEEK_META = {
  weekLabel: 'Week 01',
  dateRange: 'Dec 14 – Dec 20',
  filledCount: 6,
  targetCount: 15,
  todayIndex: 0, // Monday
}

export const MOCK_SENTENCE_SLOTS: WeekSentenceSlot[] = [
  {
    slot: 1,
    text: 'I try to articulate my thoughts clearly before jumping into conclusions.',
    contextTag: 'Communication',
    linkedArticleTitle: 'Thinking Before Speaking in Fast Meetings',
    dailyDots: [true, true, true, false, false, false, false],
  },
  {
    slot: 2,
    text: 'Consistent daily exposure matters more than occasional intense study.',
    contextTag: 'Habit',
    linkedArticleTitle: 'Why Small Daily Reading Compounds',
    dailyDots: [true, true, false, false, false, false, false],
  },
  {
    slot: 3,
    text: 'She offered a nuanced perspective that shifted the entire conversation.',
    contextTag: 'Vocabulary',
    linkedArticleTitle: 'The Art of Nuanced Disagreement',
    dailyDots: [true, false, false, false, false, false, false],
  },
  {
    slot: 4,
    text: 'Rather than rushing through the passage, pause to notice sentence rhythm.',
    contextTag: 'Fluency',
    linkedArticleTitle: 'Cadence and Rhythm in Modern Essays',
    dailyDots: [true, true, false, false, false, false, false],
  },
  {
    slot: 5,
    text: 'Could you elaborate on the reasoning behind that architectural choice?',
    contextTag: 'Work',
    linkedArticleTitle: 'Asking Better Technical Questions',
    dailyDots: [false, false, false, false, false, false, false],
  },
  {
    slot: 6,
    text: 'Over time, unfamiliar idioms begin to feel intuitive in context.',
    contextTag: 'Immersion',
    linkedArticleTitle: 'Learning Idioms Through Real Prose',
    dailyDots: [false, false, false, false, false, false, false],
  },
  ...Array.from({ length: 9 }, (_, index) => ({
    slot: index + 7,
    text: null,
    dailyDots: [false, false, false, false, false, false, false],
  })),
]
