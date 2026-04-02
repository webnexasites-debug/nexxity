import { FeatureCard } from '../components/Cards';
import { WHAT_WE_DO } from '../constants';

export function Features() {
  return (
    <main className="pt-32">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="mb-20 text-center">
          <h1 className="text-5xl md:text-8xl font-black font-display tracking-tighter mb-4 uppercase">WHAT WE DO</h1>
          <p className="text-secondary-text max-w-2xl mx-auto uppercase tracking-widest text-sm">
            WE DESIGN AND DEPLOY AI SYSTEMS THAT DIRECTLY IMPACT REVENUE, EFFICIENCY, AND SCALABILITY.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {WHAT_WE_DO.map((feature, i) => (
            <FeatureCard 
              key={i} 
              title={feature.title}
              mainPoint={feature.mainPoint}
              outcome={feature.outcome}
              size={feature.size as 'small' | 'large'}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
