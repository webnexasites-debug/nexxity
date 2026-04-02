import { motion } from 'motion/react';
import { TEAM } from '../constants';

export function About() {
  return (
    <main className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-8xl font-black font-display tracking-tighter mb-8 uppercase">ABOUT NEXXITY</h1>
          <p className="text-xl text-secondary-text leading-relaxed uppercase tracking-widest">
            AI isn’t a stranger. It’s your shadow — the part of your business that never stops working. 
            We are engineering a future where growth is automated, measurable, and predictable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-32">
          <div className="p-12 glass rounded-[3rem]">
            <h3 className="text-accent font-black text-2xl mb-6 uppercase">OUR MISSION</h3>
            <p className="text-white text-lg leading-relaxed">
              To position India at the forefront of the global AI revolution by creating high-impact, scalable AI systems that redefine how businesses operate.
            </p>
          </div>
          <div className="p-12 glass rounded-[3rem]">
            <h3 className="text-accent font-black text-2xl mb-6 uppercase">OUR VISION</h3>
            <p className="text-white text-lg leading-relaxed">
              To embed technology into every layer of business and life, and elevate Indian business infrastructure to a level where it competes and leads globally.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black font-display tracking-tighter mb-4 uppercase">THE ARCHITECTS OF INTELLIGENCE</h2>
            <p className="text-secondary-text uppercase tracking-widest text-xs">A POWERHOUSE OF VISIONARIES BUILDING THE FUTURE.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-white/5 border border-white/10"
              >
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h4 className="text-xl font-black uppercase tracking-tight text-white mb-1">{member.name}</h4>
                  <p className="text-accent text-[10px] font-black uppercase tracking-[0.2em]">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
