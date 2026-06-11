import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Smile, MessagesSquare } from 'lucide-react';
import { DecoderCard } from '../components/DecoderCard';
import { EmojiAnalyzer } from '../components/EmojiAnalyzer';
import { HistoryPanel } from '../components/HistoryPanel';
import { useHistory } from '../hooks/useHistory';
import type { DecoderResult } from '../types';

interface HomeProps {
  onToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

function SectionCard({
  title,
  icon: Icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-3xl p-5 sm:p-6"
      style={{
        background: 'rgba(18,18,31,0.9)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 4px 32px rgba(0,0,0,0.3)',
      }}
    >
      <div className="flex items-center gap-2 mb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
        <Icon size={13} className="text-purple-400" />
        <span className="font-display font-semibold text-sm text-zinc-300">{title}</span>
      </div>
      {children}
    </motion.div>
  );
}

export function Home({ onToast }: HomeProps) {
  const { history, addEntry, clearHistory } = useHistory();
  const [prefillMessage, setPrefillMessage] = useState<string | undefined>();
  const [prefillKey, setPrefillKey] = useState(0);

  const handleResult = (result: DecoderResult) => {
    addEntry({
      id: result.id,
      originalMessage: result.originalMessage,
      translation: result.translation,
      riskLevel: result.subtext.riskLevel,
      timestamp: result.timestamp.toISOString(),
    });
  };

  const handleHistorySelect = (message: string) => {
    setPrefillMessage(message);
    setPrefillKey(k => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 pb-4 space-y-6">
      {/* Main decoder */}
      <DecoderCard
        key={prefillKey}
        onResult={handleResult}
        onToast={onToast}
        prefillMessage={prefillMessage}
      />

      {/* Secondary section grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        <SectionCard title="Emoji Analyzer" icon={Smile} delay={0.4}>
          <EmojiAnalyzer />
        </SectionCard>

        <SectionCard title="Analysis History" icon={Clock} delay={0.5}>
          <HistoryPanel
            history={history}
            onClear={() => {
              clearHistory();
              onToast('History cleared.', 'info');
            }}
            onSelect={handleHistorySelect}
          />
        </SectionCard>
      </div>

      {/* Examples section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-3xl p-5 sm:p-6"
        style={{
          background: 'rgba(18,18,31,0.9)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <div className="flex items-center gap-2 mb-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
          <MessagesSquare size={13} className="text-pink-400" />
          <span className="font-display font-semibold text-sm text-zinc-300">Classic Danger Messages</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {[
            { msg: "I'm fine.", risk: 'High' },
            { msg: "K", risk: 'Maximum' },
            { msg: "Do whatever you want.", risk: 'Extreme' },
            { msg: "Fine.", risk: 'Extreme' },
            { msg: "We'll see.", risk: 'High' },
            { msg: "Noted.", risk: 'Elevated' },
            { msg: "Must be nice.", risk: 'Very High' },
            { msg: "Good for you.", risk: 'High' },
          ].map(({ msg, risk }) => (
            <button
              key={msg}
              onClick={() => {
                setPrefillMessage(msg);
                setPrefillKey(k => k + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="p-3 rounded-2xl text-left transition-all group active:scale-95"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(244,114,182,0.3)'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(244,114,182,0.06)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.03)'; }}
            >
              <p className="font-body text-sm text-zinc-200 mb-1">"{msg}"</p>
              <p className="font-mono text-xs text-zinc-600">Risk: {risk}</p>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
