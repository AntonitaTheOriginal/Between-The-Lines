import { motion } from 'framer-motion';
import type { EmotionScores } from '../types';

interface EmotionMeterProps {
  scores: EmotionScores;
}

const EMOTIONS: { key: keyof EmotionScores; label: string; emoji: string; color: string; glow: string }[] = [
  { key: 'sarcasm', label: 'Sarcasm', emoji: '😏', color: '#a78bfa', glow: 'rgba(167,139,250,0.4)' },
  { key: 'annoyance', label: 'Annoyance', emoji: '😤', color: '#f472b6', glow: 'rgba(244,114,182,0.4)' },
  { key: 'happiness', label: 'Happiness', emoji: '😊', color: '#4ade80', glow: 'rgba(74,222,128,0.4)' },
  { key: 'confusion', label: 'Confusion', emoji: '🤔', color: '#22d3ee', glow: 'rgba(34,211,238,0.4)' },
  { key: 'sleepiness', label: 'Sleepiness', emoji: '😴', color: '#fbbf24', glow: 'rgba(251,191,36,0.4)' },
];

function Bar({ value, color, glow, delay }: { value: number; color: string; glow: string; delay: number }) {
  return (
    <div className="relative h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          boxShadow: `0 0 8px ${glow}`,
        }}
      />
    </div>
  );
}

export function EmotionMeter({ scores }: EmotionMeterProps) {
  return (
    <div className="space-y-3">
      {EMOTIONS.map(({ key, label, emoji, color, glow }, i) => (
        <div key={key}>
          <div className="flex items-center justify-between mb-1">
            <span className="flex items-center gap-1.5 font-body text-sm text-zinc-300">
              <span>{emoji}</span>
              <span>{label}</span>
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="font-mono text-xs"
              style={{ color }}
            >
              {scores[key]}%
            </motion.span>
          </div>
          <Bar value={scores[key]} color={color} glow={glow} delay={0.2 + i * 0.1} />
        </div>
      ))}
    </div>
  );
}
