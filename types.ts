// Fix: Moved LanguageCode here from translations.ts to break a circular dependency
// and defined a set of supported language codes.
export type LanguageCode = 'en' | 'es';

export interface Option {
  text: string;
  value: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
}

export interface Question {
  id: number;
  question: string;
  options: [Option, Option];
}

export interface MBTIResult {
  type: string;
  description: string;
  careerSuggestions: string[];
  strengths: string[];
}

export type GameState = 'welcome' | 'quiz' | 'loading' | 'finished';

export type Language = {
  code: LanguageCode;
  name: string;
}

export type Translation = {
  welcomeTitle: string;
  welcomeDescription: string;
  startButton: string;
  questionLabel: (current: number, total: number) => string;
  resultTitle: string;
  descriptionLabel: string;
  strengthsLabel: string;
  careersLabel: string;
  restartButton: string;
  shareButton: string;
  copiedButton: string;
  loadingTitle: string;
  loadingDescription: string;
  footerText: string;
  questions: {
    question: string;
    options: [string, string];
  }[];
};