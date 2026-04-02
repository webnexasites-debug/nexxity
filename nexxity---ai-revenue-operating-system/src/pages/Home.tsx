import { Canvas } from '@react-three/fiber';
import { motion } from 'motion/react';
import { NetworkBackground } from '../components/NetworkBackground';
import { WhyNexxityCard } from '../components/Cards';
import { Testimonials } from '../components/Testimonials';
import { Community } from '../components/Community';
import { WHY_NEXXITY } from '../constants';
import { ArrowRight } from 'lucide-react';

export function Home({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0 opacity-40">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <NetworkBackground />
          </Canvas>
        </div>

        <div className="relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-black font-display tracking-tighter mb-6 leading-[0.9] uppercase">
              India’s Next Revolution <br />
              <span className="text-accent">Isn’t Noise</span> — It’s Intelligence.
            </h1>
            <p className="text-secondary-text text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed uppercase tracking-widest">
              WE ARE BUILDING AN AI-POWERED REVENUE OPERATING SYSTEM DESIGNED TO AUTOMATE HOW BUSINESSES GENERATE, MANAGE, AND CONVERT OPPORTUNITIES GLOBALLY.
            </p>
            <div className="flex items-center justify-center">
              <motion.button
                onClick={onGetStarted}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-accent text-black font-black rounded-full flex items-center gap-2 group uppercase tracking-[0.2em]"
              >
                Build Your AI Workforce
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Statement (Why Nexxity) */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-tighter mb-4 uppercase">THE PROBLEM WE SOLVE</h2>
          <p className="text-secondary-text uppercase tracking-widest text-xs">TRADITIONAL MARKETING IS FADING; IT'S TIME FOR A NEW STANDARD.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHY_NEXXITY.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <WhyNexxityCard {...item} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Community */}
      <Community />
    </main>
  );
}
