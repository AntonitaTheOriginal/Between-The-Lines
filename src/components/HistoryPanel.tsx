import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Trash2 } from 'lucide-react';
import { RiskBadge } from './RiskBadge';
import type { HistoryEntry } from '../types';

interface HistoryPanelProps {
  history: HistoryEntry[];
  onClear: () => void;
  onSelect: (message: string) => void;
}

export function HistoryPanel({ history, onClear, onSelect }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-3">📭</div>
        <p className="font-body text-sm text-zinc-600">No analyses yet.</p>
        <p className="font-mono text-xs text-zinc-700 mt-1">Decode a message to start your history.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={12} className="text-zinc-500" />
          <span className="font-mono text-xs text-zinc-500">{history.length} entries</span>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 font-mono text-xs text-zinc-600 hover:text-red-400 transition-colors"
        >
          <Trash2 size={11} />
          Clear all
        </button>
      </div>

      <AnimatePresence>
        {history.map((entry, i) => (
          <motion.button
            key={entry.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => onSelect(entry.originalMessage)}
            className="w-full text-left p-3 rounded-2xl transition-all group"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
            whileHover={{ background: 'rgba(167,139,250,0.06)', borderColor: 'rgba(167,139,250,0.15)' }}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <p className="font-body text-sm text-zinc-200 truncate flex-1">
                "{entry.originalMessage}"
              </p>
              <RiskBadge level={entry.riskLevel} label={entry.riskLevel} size="sm" />
            </div>
            <p className="font-body text-xs text-zinc-600 truncate">
              {entry.translation}
            </p>
            <p className="font-mono text-xs text-zinc-700 mt-1">
              {new Date(entry.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
