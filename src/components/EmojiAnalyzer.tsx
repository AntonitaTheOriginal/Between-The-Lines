import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smile, Search } from 'lucide-react';
import { analyzeEmoji } from '../utils/decoder';
import type { EmojiAnalysis } from '../types';

const QUICK_EMOJIS = ['👍', '😂', '🙃', '👀', '💀', '❤️', '🤷', '😭', '✨', '🫠', '🤔', '😐'];

export function EmojiAnalyzer() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<EmojiAnalysis | null>(null);

  const analyze = (emoji?: string) => {
    const target = emoji ?? input;
    if (!target.trim()) return;
    if (emoji) setInput(emoji);
    setResult(analyzeEmoji(target));
  };

  return (
    <div className="space-y-4">
      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && analyze()}
          placeholder="Paste emoji(s) here..."
          className="flex-1 rounded-xl px-4 py-2.5 font-body text-sm text-white placeholder-zinc-600 outline-none transition-all text-xl"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          onFocus={e => { e.currentTarget.style.borderColor = 'rgba(167,139,250,0.4)'; }}
          onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
        />
        <button
          onClick={() => analyze()}
          className="px-4 py-2.5 rounded-xl flex items-center gap-2 font-body text-sm font-medium transition-all active:scale-95"
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.6), rgba(219,39,119,0.6))',
            border: '1px solid rgba(167,139,250,0.3)',
            color: 'white',
          }}
        >
          <Search size={14} />
          <span className="hidden sm:inline">Decode</span>
        </button>
      </div>

      {/* Quick picks */}
      <div>
        <p className="font-mono text-xs text-zinc-600 mb-2">Quick picks:</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_EMOJIS.map(e => (
            <button
              key={e}
              onClick={() => analyze(e)}
              className="w-9 h-9 rounded-xl text-xl flex items-center justify-center transition-all active:scale-90"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={e2 => { (e2.currentTarget as HTMLButtonElement).style.background = 'rgba(167,139,250,0.15)'; }}
              onMouseLeave={e2 => { (e2.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'; }}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      {/* Result */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-2xl p-4 space-y-2 overflow-hidden"
            style={{
              background: 'rgba(167,139,250,0.06)',
              border: '1px solid rgba(167,139,250,0.2)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{result.emoji}</span>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <Smile size={12} className="text-purple-400" />
                  <span className="font-mono text-xs text-purple-400">Emoji Analysis</span>
                </div>
                <p className="font-mono text-xs text-zinc-500 italic">"{result.vibe}"</p>
              </div>
            </div>
            <p className="font-body text-sm text-zinc-200 leading-relaxed">{result.analysis}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
