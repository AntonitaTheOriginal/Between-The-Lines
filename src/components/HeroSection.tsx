import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

export function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="text-center py-12 px-4 max-w-3xl mx-auto"
    >
      {/* Tag */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full font-mono text-xs"
        style={{
          background: 'rgba(167,139,250,0.1)',
          border: '1px solid rgba(167,139,250,0.3)',
          color: '#c4b5fd',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block" style={{ animation: 'pulse 1.5s infinite' }} />
        AI-Powered · Entertainment Only · No Mind Reading
      </motion.div>

      {/* Headline */}
      <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight mb-4">
        <span className="text-white">What did they</span>
        <br />
        <span
          style={{
            background: 'linear-gradient(135deg, #a78bfa 0%, #f472b6 50%, #22d3ee 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          actually mean?
        </span>
      </h1>

      <p className="font-body text-zinc-400 text-base sm:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
        Paste any message. Get a hilariously overanalyzed interpretation.
        Because sometimes "fine" means fine, and sometimes it really doesn't.
      </p>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono"
        style={{
          background: 'rgba(251,191,36,0.08)',
          border: '1px solid rgba(251,191,36,0.2)',
          color: '#fbbf24',
        }}
      >
        <AlertCircle size={12} />
        This app is for fun only. It cannot actually read minds.
      </motion.div>
    </motion.div>
  );
}
