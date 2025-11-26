export interface WordItem {
  id: string;
  english: string;
  chinese: string;
  unit: number;
  category?: 'animal' | 'greeting' | 'common' | 'family';
}

export enum GameMode {
  ENG_TO_CN = 'ENG_TO_CN',
  CN_TO_ENG = 'CN_TO_ENG',
}

export enum AppState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  SUMMARY = 'SUMMARY',
}

export interface QuizQuestion {
  targetWord: WordItem;
  options: WordItem[]; // The correct answer + 3 distractors
  userAnswer?: WordItem;
  isCorrect?: boolean;
}