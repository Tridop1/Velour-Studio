import { motion } from 'motion/react';

export default function TeamHero() {
  return (
    <section className="relative py-20 md:py-32 px-6 bg-velour-black overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img 
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=2000" 
          alt="Team Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">The Visionaries</span>
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-serif text-velour-cream mb-6">Meet the <span className="italic">Artists</span></h1>
          <p className="text-velour-cream/60 max-w-2xl mx-auto text-lg italic font-serif">
            A collective of world-class stylists, colorists, and beauty experts dedicated to your transformation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
