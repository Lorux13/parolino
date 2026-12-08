export type WorldId =
  | 'cibo'
  | 'animali'
  | 'famiglia'
  | 'giochi'
  | 'casa'
  | 'natura';

export interface WorldTheme {
  id: WorldId;
  spokenTitleIt: string; // spoken aloud when tapped (no reading needed!)
  titleIt: string; // for parent view
  titleDa: string; // for parent view
  illustrationId: string;
  accentBg: string;
  accentBorder: string;
  ringColor: string;
}

export interface CardEntity {
  id: string;
  spokenIt: string; // e.g., "il papà", "mangia", "la pizza"
  labelIt: string;
  labelDa: string;
  role: 'subject' | 'verb' | 'object';
  illustrationId: string;
}

export interface SentenceUnit {
  id: string;
  worldId: WorldId;
  subjectId: string;
  verbId: string;
  objectId: string;
  fullItalian: string;
  danish: string;
  // Optional hand-picked distractors so visual choices are unmistakably distinct
  subjectDistractors?: [string, string];
  verbDistractors?: [string, string];
  objectDistractors?: [string, string];
}

export type ParentLanguage = 'it' | 'da';

export interface AppSettings {
  speechRate: number;
  selectedVoiceURI: string;
  soundEffects: boolean;
  showTextOnComplete: boolean; // FALSE by default -> 100% zero-reading visual UI!
  parentLang: ParentLanguage;
}

export interface ProgressState {
  completedSentenceIds: string[];
  voiceRecordedSentenceIds: string[];
  stars: number;
}
