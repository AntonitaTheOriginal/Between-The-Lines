import { motion } from 'framer-motion';
import { Zap, Heart } from 'lucide-react';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="text-center py-10 px-4"
    >
      <div className="flex items-center justify-center gap-2 font-mono text-xs text-zinc-700 mb-2">
        <Zap size={11} className="text-purple-600" />
        <span>Between The Lines</span>
        <span className="text-zinc-800">·</span>
        <span>For entertainment only</span>
        <span className="text-zinc-800">·</span>
        <span className="flex items-center gap-1">Made with <Heart size={10} className="text-pink-700" /></span>
      </div>
      <p className="font-mono text-xs text-zinc-800">
        This app cannot actually read minds. All interpretations are generated for humor only.
      </p>
    </motion.footer>
  );
}
