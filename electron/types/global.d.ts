interface Sentence {
  id: string;
  title: string;
  words: [];
  createdAt: string;
}

interface Week {
  id: string;
  date: string;
  sentences: sentence[];
}

interface DBData {
  week: Week[];
}
