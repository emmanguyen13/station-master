export type ThemeStyle = 'ghibli' | 'sanrio' | 'claymation' | 'shinchan' | 'pastel';

export type GradeLevel = '3' | '4' | '5';

export interface LessonInput {
  unitTitle: string;
  rawText: string;
  imageBase64?: string;
  gradeLevel: GradeLevel;
}

export interface ExtractedLesson {
  unitTitle: string;
  vocabulary: VocabItem[];
  sentencePatterns: string[];
  grammarRules: GrammarRule[];
  dialogues: DialogueLine[];
  keyPhrases: string[];
}

export interface VocabItem {
  word: string;
  meaning: string;
  pronunciation: string;
  difficulty: 'green' | 'yellow' | 'red'; // traffic light
  exampleSentence: string;
}

export interface GrammarRule {
  rule: string;
  formula: string;
  examples: string[];
  monsterName: string;
  monsterDescription: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  isBlank: boolean; // if true, student fills in
}

export interface Station1Data {
  type: 'vocabulary_explorer';
  title: string;
  words: VocabItem[];
  instruction: string;
}

export interface Station2Data {
  type: 'traffic_light';
  title: string;
  greenWords: VocabItem[];
  yellowWords: VocabItem[];
  redWords: VocabItem[];
  instruction: string;
}

export interface Station3Data {
  type: 'comic_strip';
  title: string;
  panels: {
    speaker: string;
    text: string;
    isBlank: boolean;
  }[];
  instruction: string;
}

export interface Station4Data {
  type: 'sentence_builder';
  title: string;
  patterns: {
    pattern: string;
    scrambledWords: string[];
    answer: string;
  }[];
  instruction: string;
}

export interface Station5Data {
  type: 'grammar_monster';
  title: string;
  rules: GrammarRule[];
  instruction: string;
}

export interface Station6Data {
  type: 'shadowing_corner';
  title: string;
  phrases: {
    text: string;
    pronunciation: string;
  }[];
  instruction: string;
}

export type StationData = Station1Data | Station2Data | Station3Data | Station4Data | Station5Data | Station6Data;

export interface HandoutData {
  id: string;
  unitTitle: string;
  gradeLevel: GradeLevel;
  theme: ThemeStyle;
  stations: [Station1Data, Station2Data, Station3Data, Station4Data, Station5Data, Station6Data];
  createdAt: string;
}

export type WorkflowStep = 'input' | 'analyzing' | 'preview' | 'theme' | 'export';

export interface ThemeConfig {
  name: string;
  label: string;
  labelVi: string;
  bgColor: string;
  cardBg: string;
  headerBg: string;
  accentColor: string;
  textColor: string;
  borderColor: string;
  stationColors: string[];
  fontClass: string;
  decorEmoji: string[];
}
