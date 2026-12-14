export interface RelatedArticle {
  id: string
  title: string
  source: string
  readTime: string
  linkedSentenceNumber: string
  linkedSentenceText: string
  isSavedPermanently: boolean
  paragraphs: string[]
}

export const MOCK_ARTICLES: RelatedArticle[] = [
  {
    id: 'art-1',
    title: 'Thinking Before Speaking in Fast Meetings',
    source: 'Editorial Essay',
    readTime: '3 min read',
    linkedSentenceNumber: '01',
    linkedSentenceText:
      'I try to articulate my thoughts clearly before jumping into conclusions.',
    isSavedPermanently: true,
    paragraphs: [
      'In fast-paced discussions, clarity is rarely an accident of speed. Speakers who sound effortless usually pause for half a beat to organize a claim before voicing it.',
      'When you practice articulating a single idea cleanly—without filler words or premature conclusions—listeners follow your reasoning with far less friction.',
      'Reading short essays aloud after reviewing your weekly sentences trains both cadence and word choice in natural contexts.',
    ],
  },
  {
    id: 'art-2',
    title: 'Why Small Daily Reading Compounds',
    source: 'Language Notes',
    readTime: '4 min read',
    linkedSentenceNumber: '02',
    linkedSentenceText:
      'Consistent daily exposure matters more than occasional intense study.',
    isSavedPermanently: true,
    paragraphs: [
      'Ten quiet minutes with a well-written paragraph each day builds familiarity with phrasing that hours of weekend cramming cannot replicate.',
      'Re-encountering a sentence structure across real articles cements how native prose transitions between ideas.',
    ],
  },
  {
    id: 'art-3',
    title: 'The Art of Nuanced Disagreement',
    source: 'Communication Journal',
    readTime: '5 min read',
    linkedSentenceNumber: '03',
    linkedSentenceText:
      'She offered a nuanced perspective that shifted the entire conversation.',
    isSavedPermanently: false,
    paragraphs: [
      'Nuance lives in qualifiers, contrasts, and calm precision. Instead of flattening an issue into extremes, thoughtful writers leave room for competing truths.',
      'Notice how a single well-placed adjective can soften tension while sharpening the point you want to make.',
    ],
  },
  {
    id: 'art-4',
    title: 'Cadence and Rhythm in Modern Essays',
    source: 'Style Reader',
    readTime: '4 min read',
    linkedSentenceNumber: '04',
    linkedSentenceText:
      'Rather than rushing through the passage, pause to notice sentence rhythm.',
    isSavedPermanently: false,
    paragraphs: [
      'Short sentences land with certainty. Longer sentences carry momentum, letting clauses unfold like steps down a hallway.',
      'Paying attention to rhythm turns passive reading into active ear training.',
    ],
  },
]
