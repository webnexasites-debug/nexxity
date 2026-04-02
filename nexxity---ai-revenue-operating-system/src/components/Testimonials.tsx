import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Nexxity transformed our sales process. We're booking 3x more meetings with half the effort.",
    author: "Siddharth Malhotra",
    role: "CEO, TechFlow India"
  },
  {
    quote: "The AI Sales Agent handles objections better than our junior SDRs. It's a game changer.",
    author: "Priya Sharma",
    role: "Head of Growth, ScaleUp"
  },
  {
    quote: "Predictable revenue is no longer a dream. Nexxity's infrastructure is rock solid.",
    author: "Rahul Verma",
    role: "Founder, Zenith Solutions"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-tighter mb-4 uppercase">WHAT OUR CLIENTS SAY</h2>
          <p className="text-secondary-text uppercase tracking-widest text-xs">REAL RESULTS FROM REAL BUSINESSES</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-3xl relative"
            >
              <Quote className="text-accent/20 absolute top-6 right-6" size={40} />
              <p className="text-white text-lg mb-8 leading-relaxed italic">"{t.quote}"</p>
              <div>
                <h4 className="font-bold text-white uppercase tracking-tight">{t.author}</h4>
                <p className="text-accent text-xs font-bold uppercase tracking-widest">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
