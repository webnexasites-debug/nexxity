import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { cn } from '../lib/utils';

import { Link } from 'react-router-dom';

export function Navbar({ onGetStarted }: { onGetStarted: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between bg-background/80 backdrop-blur-md border-b border-white/5">
      <Link to="/" className="flex items-center gap-2">
        <img 
          src="https://i.ibb.co/4wx9gD05/image.png" 
          alt="Nexxity Logo" 
          className="h-8 w-auto"
          referrerPolicy="no-referrer"
        />
        <span className="text-xl font-bold tracking-tighter font-display">NEXXITY</span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <motion.div key={link.label}>
            <Link
              to={link.href}
              className="text-[10px] font-black text-secondary-text hover:text-white transition-colors tracking-[0.2em]"
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
        <motion.button
          onClick={onGetStarted}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2 bg-accent text-black font-black text-[10px] rounded-full hover:shadow-[0_0_20px_rgba(0,209,255,0.4)] transition-all tracking-[0.2em]"
        >
          GET STARTED
        </motion.button>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-background border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm font-black text-secondary-text hover:text-white tracking-[0.2em]"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button 
              onClick={() => {
                setIsOpen(false);
                onGetStarted();
              }}
              className="w-full py-4 bg-accent text-black font-black rounded-lg tracking-[0.2em] text-xs"
            >
              GET STARTED
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
