import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Copy, Share2, Zap, Shuffle } from 'lucide-react';
import { buildDecoderResult } from '../utils/decoder';
import { EmotionMeter } from './EmotionMeter';
import { RiskBadge } from './RiskBadge';
import { OverthinkingSimulator } from './OverthinkingSimulator';
import { DRAMA_MESSAGES } from '../data/examples';
import type { DecoderResult } from '../types';
import confetti from 'canvas-confetti';

interface DecoderCardProps {
  onResult: (result: DecoderResult) => void;
  onToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  prefillMessage?: string;
}

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && <span className="inline-block w-0.5 h-4 bg-purple-400 ml-0.5 align-middle" style={{ animation: 'pulse 0.8s infinite' }} />}
    </span>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ opacity: i < rating ? 1 : 0.2, fontSize: '14px' }}>⭐</span>
      ))}
    </div>
  );
}

type Tab = 'translation' | 'emotions' | 'subtext' | 'overthinking';

export function DecoderCard({ onResult, onToast, prefillMessage }: DecoderCardProps) {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<DecoderResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('translation');
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      decode(prefillMessage);
    }
  }, [prefillMessage]);

  const decode = async (msg?: string) => {
    const target = (msg ?? message).trim();
    if (!target) return;
    setLoading(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 600));
    const res = buildDecoderResult(target);
    setResult(res);
    setActiveTab('translation');
    setLoading(false);
    onResult(res);

    if (res.subtext.riskLevel === 'danger') {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#f472b6', '#a78bfa', '#ef4444', '#fbbf24'] });
      onToast('🔴 Danger Zone detected. Godspeed.', 'warning');
    }

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const randomDrama = () => {
    const msg = DRAMA_MESSAGES[Math.floor(Math.random() * DRAMA_MESSAGES.length)];
    setMessage(msg);
    decode(msg);
  };

  const copyResult = () => {
    if (!result) return;
    const text = `"${result.originalMessage}"\n\nTranslation: ${result.translation}\n\nRisk Level: ${result.subtext.riskLabel}`;
    navigator.clipboard.writeText(text);
    onToast('Copied to clipboard!', 'success');
  };

  const shareResult = () => {
    if (!result) return;
    const text = `"${result.originalMessage}" — According to Between The Lines, this means: ${result.translation}`;
    if (navigator.share) {
      navigator.share({ text }).catch(() => { });
    } else {
      navigator.clipboard.writeText(text);
      onToast('Share text copied!', 'success');
    }
  };

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'translation', label: 'Translation', emoji: '💬' },
    { id: 'emotions', label: 'Emotions', emoji: '📊' },
    { id: 'subtext', label: 'Subtext', emoji: '🔍' },
    { id: 'overthinking', label: 'Overthinking', emoji: '🧠' },
  ];

  return (
    <div className="space-y-4">
      {/* Input Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="rounded-3xl p-5 sm:p-6"
        style={{
          background: 'rgba(18,18,31,0.9)',
          border: '1px solid rgba(124,58,237,0.2)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 48px rgba(0,0,0,0.4)',
        }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={14} className="text-purple-400" />
          <span className="font-mono text-xs text-zinc-500">Paste a message to decode</span>
        </div>

        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && e.metaKey && decode()}
          placeholder={`Try: "I'm fine." or "K" or "Do whatever you want."`}
          rows={3}
          className="w-full rounded-2xl px-4 py-3 font-body text-base text-white placeholder-zinc-600 resize-none outline-none transition-all"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          onFocus={e => { e.currentTarget.style.borderColor = 'rgba(167,139,250,0.4)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.12)'; }}
          onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
        />

        <div className="flex flex-col sm:flex-row gap-2 mt-3">
          <button
            onClick={() => decode()}
            disabled={loading || !message.trim()}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-display font-semibold text-sm transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #db2777)',
              boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
            }}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Zap size={14} />
                Decode This
              </>
            )}
          </button>
          <button
            onClick={randomDrama}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-display font-semibold text-sm transition-all active:scale-95 disabled:opacity-40"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#f472b6',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(244,114,182,0.12)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)'; }}
          >
            <Shuffle size={14} />
            Give Me Drama
          </button>
        </div>

        <p className="font-mono text-xs text-zinc-700 mt-2 text-center hidden sm:block">
          Press ⌘ + Enter to decode
        </p>
      </motion.div>

      {/* Result Card */}
      <AnimatePresence>
        {result && (
          <motion.div
            ref={resultRef}
            key={result.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl overflow-hidden"
            style={{
              background: 'rgba(18,18,31,0.95)',
              border: '1px solid rgba(124,58,237,0.25)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 48px rgba(124,58,237,0.15)',
            }}
          >
            {/* Result header */}
            <div
              className="px-5 sm:px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="px-3 py-1 rounded-xl font-body text-xs truncate max-w-[180px] sm:max-w-xs"
                  style={{ background: 'rgba(255,255,255,0.05)', color: '#a1a1aa' }}
                >
                  "{result.originalMessage}"
                </div>
                <RiskBadge level={result.subtext.riskLevel} label={result.subtext.riskLabel} size="sm" />
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyResult}
                  className="p-2 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all"
                  title="Copy result"
                >
                  <Copy size={13} />
                </button>
                <button
                  onClick={shareResult}
                  className="p-2 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all"
                  title="Share result"
                >
                  <Share2 size={13} />
                </button>
              </div>
            </div>

            {/* Difficulty */}
            <div
              className="px-5 sm:px-6 py-3 flex items-center gap-3"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
            >
              <span className="font-mono text-xs text-zinc-600">Difficulty:</span>
              <StarRating rating={result.difficultyRating} />
              <span className="font-body text-xs text-zinc-500 hidden sm:inline">{result.difficultyLabel}</span>
            </div>

            {/* Tabs */}
            <div
              className="flex px-5 sm:px-6 gap-1 pt-3 pb-0 overflow-x-auto"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-t-xl font-body text-xs whitespace-nowrap transition-all"
                  style={{
                    background: activeTab === tab.id ? 'rgba(124,58,237,0.15)' : 'transparent',
                    color: activeTab === tab.id ? '#c4b5fd' : '#52525b',
                    borderBottom: activeTab === tab.id ? '2px solid #7c3aed' : '2px solid transparent',
                  }}
                >
                  <span>{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="px-5 sm:px-6 py-5 min-h-[200px]">
              <AnimatePresence mode="wait">
                {activeTab === 'translation' && (
                  <motion.div
                    key="translation"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="px-2 py-0.5 rounded-lg font-mono text-xs"
                        style={{ background: 'rgba(167,139,250,0.15)', color: '#a78bfa' }}
                      >
                        Translation
                      </span>
                    </div>
                    <p className="font-body text-base sm:text-lg text-zinc-100 leading-relaxed">
                      <TypewriterText text={result.translation} />
                    </p>
                  </motion.div>
                )}

                {activeTab === 'emotions' && (
                  <motion.div
                    key="emotions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="font-mono text-xs text-zinc-600 mb-4">Detected emotional composition:</p>
                    <EmotionMeter scores={result.emotionScores} />
                  </motion.div>
                )}

                {activeTab === 'subtext' && (
                  <motion.div
                    key="subtext"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div
                        className="p-4 rounded-2xl"
                        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                      >
                        <p className="font-mono text-xs text-zinc-600 mb-2">📤 What was said</p>
                        <p className="font-body text-sm text-zinc-200">"{result.subtext.whatWasSaid}"</p>
                      </div>
                      <div
                        className="p-4 rounded-2xl"
                        style={{ background: 'rgba(167,139,250,0.05)', border: '1px solid rgba(167,139,250,0.15)' }}
                      >
                        <p className="font-mono text-xs text-zinc-500 mb-2">🔮 What might be meant</p>
                        <p className="font-body text-sm text-zinc-200">{result.subtext.whatMightBeMeant}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <span className="font-mono text-xs text-zinc-500">Risk Level:</span>
                      <RiskBadge level={result.subtext.riskLevel} label={result.subtext.riskLabel} />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'overthinking' && (
                  <motion.div
                    key="overthinking"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <OverthinkingSimulator scenarios={result.overthinkingScenarios} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
