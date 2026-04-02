export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface VocabularyCard {
  id: string;
  german: string;
  english: string;
  exampleDe: string;
  exampleEn: string;
  category: string;
  level: CEFRLevel;
}

export interface GrammarCard {
  id: string;
  title: string;
  level: CEFRLevel;
  explanation: string;
  rules: string[];
  examples: { german: string; english: string }[];
  tip?: string;
}

export interface QuizQuestion {
  id: string;
  type: "multiple-choice" | "fill-in-blank";
  level: CEFRLevel;
  category: "vocabulary" | "grammar";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface LevelInfo {
  level: CEFRLevel;
  name: string;
  description: string;
  canDo: string[];
  vocabSize: string;
  grammarTopics: string[];
  timeToReach: string;
  color: string;
}

export interface Story {
  slug: string;
  title: string;
  level: CEFRLevel;
  description: string;
  paragraphs: AnnotatedParagraph[];
}

export interface AnnotatedParagraph {
  sentences: AnnotatedWord[][];
}

export interface AnnotatedWord {
  german: string;
  english: string;
  isPhrase?: boolean;
}
