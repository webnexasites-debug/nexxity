import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface BentoCardProps {
  title: string;
  description: string;
  className?: string;
}

export function WhyNexxityCard({ title, description, className }: BentoCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative h-full w-full rounded-2xl border border-red-900/30 bg-black p-8 transition-all hover:border-accent hover:shadow-[0_0_30px_rgba(0,209,255,0.15)] group",
        className
      )}
    >
      <div style={{ transform: "translateZ(50px)" }} className="flex flex-col gap-4">
        <h3 className="text-xl font-bold font-display group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-secondary-text text-sm leading-relaxed">{description}</p>
      </div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-red-500/5 to-transparent opacity-50 group-hover:from-accent/10 transition-all" />
    </motion.div>
  );
}

interface FeatureCardProps {
  title: string;
  mainPoint: string;
  outcome: string;
  size?: 'small' | 'large';
}

export function FeatureCard({ title, mainPoint, outcome, size = 'small' }: FeatureCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => setIsExpanded(!isExpanded)}
      className={cn(
        "glass rounded-2xl p-8 cursor-pointer relative overflow-hidden group",
        size === 'large' ? "md:col-span-2" : "col-span-1"
      )}
    >
      {/* Border Trace Animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-accent to-transparent animate-border-trace" />
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-3 font-display group-hover:text-accent transition-colors">{title}</h3>
        <p className="text-white/80 text-sm mb-4">{mainPoint}</p>
        <div className="flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          {outcome}
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 pt-6 border-t border-white/10"
          >
            <p className="text-secondary-text text-sm italic">
              Click to close details. Our AI systems are engineered for maximum impact on your revenue and scalability.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
