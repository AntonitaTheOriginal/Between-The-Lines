import { TRANSLATION_MAP, OVERTHINKING_TEMPLATES, DIFFICULTY_LABELS, EMOJI_MEANINGS } from '../data/examples';
import type { EmotionScores, SubtextAnalysis, DecoderResult, EmojiAnalysis, RiskLevel } from '../types';

// Seeded "random" based on message content for consistency
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number, index: number): number {
  const x = Math.sin(seed + index) * 10000;
  return x - Math.floor(x);
}

export function generateTranslation(message: string): string {
  const normalized = message.toLowerCase().trim().replace(/[!?]/g, '');
  
  // Check direct matches
  for (const [key, value] of Object.entries(TRANSLATION_MAP)) {
    if (normalized.includes(key) || normalized === key) {
      return value;
    }
  }

  // Generate based on message characteristics
  const seed = hashCode(message);
  const length = message.length;
  const hasQuestion = message.includes('?');
  const hasPunctuation = /[.!]$/.test(message.trim());
  const hasCapitals = message === message.toUpperCase() && message.length > 2;
  const wordCount = message.trim().split(/\s+/).length;

  if (hasCapitals) {
    return `The sender has deployed capital letters — a formatting choice that functions as a raised voice, a laser pointer, and a formal complaint simultaneously.`;
  }

  if (hasQuestion) {
    const questionResponses = [
      `This question may contain a hypothesis the sender already believes is true and would like confirmed.`,
      `A question that is technically a question but functionally a statement with a question mark attached.`,
      `The sender is inquiring. Whether they want an answer or just acknowledgment depends on context you probably don't have.`,
    ];
    return questionResponses[seed % questionResponses.length];
  }

  if (hasPunctuation && length < 10) {
    return `A short message with terminal punctuation. The period is doing more emotional work than the words.`;
  }

  if (wordCount === 1) {
    return `A single-word message that has somehow arrived carrying the emotional weight of several paragraphs.`;
  }

  const genericTranslations = [
    `This message contains ${length} characters of surface content and an unspecified amount of subtext that can only be decoded with additional context, relationship history, and possibly a spreadsheet.`,
    `The sender has communicated something. Whether the received message matches the intended message is, statistically, uncertain.`,
    `A message that could mean exactly what it says, or something adjacent to what it says, or the complete opposite. Context is your friend, if you have any.`,
    `Upon careful analysis: the sender had thoughts, selected words to represent those thoughts, and sent them. The alignment between thoughts and words remains a mystery we may never fully solve.`,
    `This message arrives formatted as a statement but contains a question, or vice versa, or both, or neither — the interpreter is left to determine this independently.`,
    `Decoded: the sender wishes to communicate something. The specific something has been encrypted behind language, tone, and timing. Good luck.`,
  ];

  return genericTranslations[seed % genericTranslations.length];
}

export function calculateRiskLevel(message: string): SubtextAnalysis {
  const normalized = message.toLowerCase().trim();
  const seed = hashCode(message);

  // High-risk triggers
  const dangerPhrases = ['fine', 'whatever', 'do what you want', "don't worry about it", 'not mad', 'good for you', 'must be nice', 'interesting', 'wow. okay', 'noted'];
  const cautionPhrases = ['okay', 'sure', 'we\'ll see', 'cool', 'k', 'if that\'s what you want'];
  const safePhrases = ['yes', 'no', 'sounds good', 'great', 'love', 'thank', 'please', 'sorry', 'help'];

  let riskLevel: RiskLevel = 'safe';
  
  if (dangerPhrases.some(p => normalized.includes(p))) {
    riskLevel = 'danger';
  } else if (cautionPhrases.some(p => normalized.includes(p))) {
    riskLevel = 'caution';
  } else if (safePhrases.some(p => normalized.includes(p))) {
    riskLevel = 'safe';
  } else {
    // Default based on length - very short messages are suspicious
    const wordCount = message.trim().split(/\s+/).length;
    if (wordCount <= 2) riskLevel = seed % 3 === 0 ? 'danger' : 'caution';
    else riskLevel = seed % 4 === 0 ? 'caution' : 'safe';
  }

  const safeSubtexts = [
    { said: message, meant: "Approximately what was said, give or take.", label: "🟢 Safe", emoji: "🟢" },
    { said: message, meant: "The literal interpretation appears to be the intended one. Remarkable.", label: "🟢 Safe", emoji: "🟢" },
  ];
  
  const cautionSubtexts = [
    { said: message, meant: "What was said, plus a layer of meaning that requires knowing the sender's full emotional state since Tuesday.", label: "🟡 Proceed Carefully", emoji: "🟡" },
    { said: message, meant: "This message is technically positive. Contextually, it may be something else entirely.", label: "🟡 Proceed Carefully", emoji: "🟡" },
  ];
  
  const dangerSubtexts = [
    { said: message, meant: "A complete audit of recent choices, delivered in the fewest possible words.", label: "🔴 Danger Zone", emoji: "🔴" },
    { said: message, meant: "The words are words. The silence between the words contains the actual message.", label: "🔴 Danger Zone", emoji: "🔴" },
    { said: message, meant: "The sender has communicated something technically, while communicating something else entirely in parallel.", label: "🔴 Danger Zone", emoji: "🔴" },
  ];

  let pool: typeof safeSubtexts;
  if (riskLevel === 'danger') pool = dangerSubtexts;
  else if (riskLevel === 'caution') pool = cautionSubtexts;
  else pool = safeSubtexts;

  const chosen = pool[seed % pool.length];

  return {
    whatWasSaid: chosen.said,
    whatMightBeMeant: chosen.meant,
    riskLevel,
    riskEmoji: chosen.emoji,
    riskLabel: chosen.label,
  };
}

export function generateEmotionScores(message: string): EmotionScores {
  const seed = hashCode(message);
  const normalized = message.toLowerCase();

  // Base scores influenced by content
  const hasFine = normalized.includes('fine');
  const hasOkay = normalized.includes('okay') || normalized.includes('ok');
  const hasK = normalized === 'k' || normalized === 'k.';
  const hasQuestion = message.includes('?');
  const isShort = message.trim().length <= 5;
  const hasDont = normalized.includes("don't") || normalized.includes("dont");
  const hasCaps = message === message.toUpperCase() && message.length > 2;

  let sarcasm = Math.floor(seededRandom(seed, 1) * 60) + 20;
  let annoyance = Math.floor(seededRandom(seed, 2) * 50) + 10;
  let happiness = Math.floor(seededRandom(seed, 3) * 50) + 5;
  let confusion = Math.floor(seededRandom(seed, 4) * 60) + 15;
  let sleepiness = Math.floor(seededRandom(seed, 5) * 40) + 10;

  if (hasFine) { sarcasm = Math.min(99, sarcasm + 40); annoyance = Math.min(99, annoyance + 30); happiness = Math.max(1, happiness - 40); }
  if (hasOkay) { confusion = Math.min(99, confusion + 20); sarcasm = Math.min(99, sarcasm + 15); }
  if (hasK) { annoyance = Math.min(99, annoyance + 50); sarcasm = Math.min(99, sarcasm + 30); happiness = Math.max(1, happiness - 50); }
  if (hasQuestion) { confusion = Math.min(99, confusion + 25); sleepiness = Math.max(1, sleepiness - 10); }
  if (isShort) { sarcasm = Math.min(99, sarcasm + 20); }
  if (hasDont) { annoyance = Math.min(99, annoyance + 20); }
  if (hasCaps) { annoyance = Math.min(99, annoyance + 40); sarcasm = Math.min(99, sarcasm + 20); }

  return { sarcasm, annoyance, happiness, confusion, sleepiness };
}

export function calculateDifficulty(message: string): { rating: number; label: string } {
  const normalized = message.toLowerCase().trim();
  const seed = hashCode(message);
  
  const impossiblePhrases = ['do whatever you want', 'fine.', "i don't care", 'whatever', 'i said i\'m not mad', 'good for you'];
  const expertPhrases = ['fine', 'we\'ll see', 'noted', 'interesting', 'must be nice'];
  const complicatedPhrases = ['okay', 'sure', 'cool', 'k', 'if that\'s'];
  const moderatePhrases = ['maybe', 'later', 'we\'ll talk', 'i guess'];

  let rating: number;
  
  if (impossiblePhrases.some(p => normalized.includes(p))) rating = 5;
  else if (expertPhrases.some(p => normalized.includes(p))) rating = 4;
  else if (complicatedPhrases.some(p => normalized.includes(p))) rating = 3;
  else if (moderatePhrases.some(p => normalized.includes(p))) rating = 2;
  else {
    const wordCount = message.trim().split(/\s+/).length;
    if (wordCount <= 2) rating = 3 + (seed % 3);
    else if (wordCount <= 5) rating = 2 + (seed % 2);
    else rating = 1 + (seed % 2);
  }

  rating = Math.min(5, Math.max(1, rating));
  return { rating, label: DIFFICULTY_LABELS[rating] };
}

export function generateOverthinkingScenarios(message: string): string[] {
  const seed = hashCode(message);
  const shuffled = [...OVERTHINKING_TEMPLATES].sort((a, b) => {
    const ai = hashCode(a + seed);
    const bi = hashCode(b + seed);
    return ai - bi;
  });
  return shuffled.slice(0, 10).map((s, i) => `Possibility #${i + 1}: "${s}"`);
}

export function analyzeEmoji(input: string): EmojiAnalysis {
  const trimmed = input.trim();
  
  // Check known emojis
  for (const [emoji, data] of Object.entries(EMOJI_MEANINGS)) {
    if (trimmed.includes(emoji)) {
      return { emoji, analysis: data.analysis, vibe: data.vibe };
    }
  }

  // Count emojis (rough heuristic)
  const emojiCount = [...trimmed].filter(c => c.codePointAt(0)! > 127).length;
  
  if (emojiCount === 0) {
    return {
      emoji: trimmed,
      analysis: "No emoji detected. The user has communicated using only the written word, like a Victorian novelist.",
      vibe: "Suspiciously text-based"
    };
  }

  if (emojiCount > 4) {
    return {
      emoji: trimmed,
      analysis: "Multiple emojis deployed in sequence. Either the sender is very enthusiastic, or they have given up on words entirely as a communication system.",
      vibe: "A mood board, not a message"
    };
  }

  return {
    emoji: trimmed,
    analysis: "An emoji combination whose meaning can only be interpreted by someone who knows the sender personally, their current emotional state, and what they had for breakfast.",
    vibe: "Contextually dependent, permanently ambiguous"
  };
}

export function buildDecoderResult(message: string): DecoderResult {
  const translation = generateTranslation(message);
  const emotionScores = generateEmotionScores(message);
  const subtext = calculateRiskLevel(message);
  const difficulty = calculateDifficulty(message);
  const overthinkingScenarios = generateOverthinkingScenarios(message);

  return {
    id: crypto.randomUUID(),
    originalMessage: message,
    translation,
    emotionScores,
    subtext,
    difficultyRating: difficulty.rating,
    difficultyLabel: difficulty.label,
    overthinkingScenarios,
    timestamp: new Date(),
  };
}
