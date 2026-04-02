import { motion } from 'motion/react';

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center gap-6"
      >
        <img 
          src="https://i.ibb.co/4wx9gD05/image.png" 
          alt="Nexxity Logo" 
          className="h-20 w-auto animate-pulse"
          referrerPolicy="no-referrer"
        />
        <div className="text-center">
          <h1 className="text-4xl font-black font-display tracking-[0.2em] text-white mb-2">NEXXITY</h1>
          <p className="text-accent text-xs font-bold tracking-[0.3em] uppercase">BUILD YOUR AI WORKFORCE</p>
        </div>
      </motion.div>
      
      <motion.div 
        className="mt-12 w-48 h-[2px] bg-white/10 relative overflow-hidden"
      >
        <motion.div 
          className="absolute inset-0 bg-accent shadow-[0_0_10px_#00D1FF]"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
}
