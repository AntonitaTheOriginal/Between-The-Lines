import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';

interface OverthinkingSimulatorProps {
  scenarios: string[];
}

export function OverthinkingSimulator({ scenarios }: OverthinkingSimulatorProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-3">
        <Brain size={14} className="text-purple-400" />
        <span className="font-mono text-xs text-zinc-500">10 reasons they haven't responded</span>
      </div>
      {scenarios.map((scenario, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07, duration: 0.3 }}
          className="flex items-start gap-3 p-2.5 rounded-xl group cursor-default"
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.04)',
          }}
          whileHover={{ background: 'rgba(167,139,250,0.06)', borderColor: 'rgba(167,139,250,0.15)' }}
        >
          <span
            className="font-mono text-xs flex-shrink-0 mt-0.5 w-5 h-5 rounded-md flex items-center justify-center"
            style={{ background: 'rgba(167,139,250,0.15)', color: '#a78bfa' }}
          >
            {i + 1}
          </span>
          <span className="font-body text-sm text-zinc-300 leading-relaxed">{scenario}</span>
        </motion.div>
      ))}
    </div>
  );
}
