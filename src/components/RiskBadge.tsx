import type { RiskLevel } from '../types';

interface RiskBadgeProps {
  level: RiskLevel;
  label: string;
  size?: 'sm' | 'md';
}

const configs = {
  safe: {
    bg: 'rgba(74,222,128,0.1)',
    border: 'rgba(74,222,128,0.3)',
    color: '#4ade80',
    dot: '#4ade80',
  },
  caution: {
    bg: 'rgba(251,191,36,0.1)',
    border: 'rgba(251,191,36,0.3)',
    color: '#fbbf24',
    dot: '#fbbf24',
  },
  danger: {
    bg: 'rgba(239,68,68,0.1)',
    border: 'rgba(239,68,68,0.3)',
    color: '#ef4444',
    dot: '#ef4444',
  },
};

export function RiskBadge({ level, label, size = 'md' }: RiskBadgeProps) {
  const cfg = configs[level];
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
  const padding = size === 'sm' ? 'px-2 py-1' : 'px-3 py-1.5';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono ${textSize} ${padding} font-medium`}
      style={{
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        color: cfg.color,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ background: cfg.dot, animation: level === 'danger' ? 'pulse 1s infinite' : undefined }}
      />
      {label}
    </span>
  );
}
