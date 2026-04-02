import { motion } from 'motion/react';
import { Users, MessageSquare, Globe } from 'lucide-react';

export function Community() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto glass rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black font-display tracking-tighter mb-6 uppercase">JOIN THE NEXXITY COMMUNITY</h2>
            <p className="text-secondary-text text-lg mb-10 leading-relaxed uppercase">
              Connect with 100+ founders and revenue leaders building the future of autonomous business. Get exclusive AI insights and early access to new features.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <Users size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest">100+ MEMBERS</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <MessageSquare size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest">DAILY INSIGHTS</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <motion.a
              href="https://chat.whatsapp.com/B5WHT8bCst2CSZM4kN0yEA"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 bg-white text-black font-black text-lg rounded-full hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] transition-all uppercase tracking-[0.2em] inline-block text-center"
            >
              JOIN WHATSAPP
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
