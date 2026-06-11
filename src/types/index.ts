export type RiskLevel = 'safe' | 'caution' | 'danger';

export interface EmotionScores {
  sarcasm: number;
  annoyance: number;
  happiness: number;
  confusion: number;
  sleepiness: number;
}

export interface SubtextAnalysis {
  whatWasSaid: string;
  whatMightBeMeant: string;
  riskLevel: RiskLevel;
  riskEmoji: string;
  riskLabel: string;
}

export interface DecoderResult {
  id: string;
  originalMessage: string;
  translation: string;
  emotionScores: EmotionScores;
  subtext: SubtextAnalysis;
  difficultyRating: number;
  difficultyLabel: string;
  overthinkingScenarios: string[];
  timestamp: Date;
}

export interface EmojiAnalysis {
  emoji: string;
  analysis: string;
  vibe: string;
}

export interface HistoryEntry {
  id: string;
  originalMessage: string;
  translation: string;
  riskLevel: RiskLevel;
  timestamp: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}
