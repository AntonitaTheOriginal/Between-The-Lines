import { motion } from 'framer-motion';
import { Zap, Github } from 'lucide-react';

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 px-4 py-3"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div
          className="rounded-2xl px-4 py-2 flex items-center gap-3"
          style={{
            background: 'rgba(18,18,31,0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(124,58,237,0.2)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
          }}
        >
          <div className="flex items-center gap-2">
            <div className="relative">
              <Zap size={18} className="text-purple-400" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-pink-400 rounded-full" style={{ animation: 'pulse 2s infinite' }} />
            </div>
            <span className="font-display font-semibold text-white text-sm tracking-tight">
              Between The Lines
            </span>
          </div>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-mono"
            style={{
              background: 'rgba(167,139,250,0.15)',
              color: '#a78bfa',
              border: '1px solid rgba(167,139,250,0.25)',
            }}
          >
            AI Decoder
          </span>
        </div>

        <div
          className="rounded-2xl px-3 py-2 flex items-center gap-3"
          style={{
            background: 'rgba(18,18,31,0.85)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(124,58,237,0.2)',
          }}
        >
          <span className="text-xs text-zinc-500 font-body hidden sm:inline">For fun only •</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-purple-400 transition-colors"
          >
            <Github size={16} />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
