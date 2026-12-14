interface Sentence {
  id: string;
  title: string;
  words: string[];
  createdAt: string;
}

interface Week {
  id: string;
  date: string;
  sentences: Sentence[];
}

interface DBData {
  week: Week[];
}
