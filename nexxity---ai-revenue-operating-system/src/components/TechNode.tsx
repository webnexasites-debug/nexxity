import { motion } from 'motion/react';
import { Hexagon } from 'lucide-react';

interface TechNodeProps {
  step: number;
  title: string;
  tech: string;
  func: string;
  outcome: string;
  isLast?: boolean;
}

export function TechNode({ step, title, tech, func, outcome, isLast }: TechNodeProps) {
  return (
    <div className="relative flex flex-col items-center group">
      {/* Vertical Line */}
      {!isLast && (
        <div className="absolute top-16 bottom-0 w-[2px] bg-white/10 overflow-hidden">
          <motion.div 
            className="w-full h-20 bg-accent shadow-[0_0_10px_#00D1FF]"
            animate={{ y: ['0%', '400%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        </div>
      )}

      {/* Node */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="relative z-10 w-16 h-16 glass rounded-full flex items-center justify-center mb-12 group-hover:border-accent transition-colors"
      >
        <span className="text-accent font-bold text-lg">{step}</span>
        
        {/* Tooltip */}
        <div className="absolute left-full ml-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          <div className="bg-accent text-black px-3 py-1 rounded text-xs font-bold uppercase">
            {outcome}
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="text-center max-w-md mb-20 px-4">
        <h4 className="text-xl font-bold mb-2 font-display">{title}</h4>
        <p className="text-accent text-sm font-mono mb-3">{tech}</p>
        <p className="text-secondary-text text-sm leading-relaxed">{func}</p>
      </div>
    </div>
  );
}
