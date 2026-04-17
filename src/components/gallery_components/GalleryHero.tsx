import { motion } from 'motion/react';

export default function GalleryHero() {
  return (
    <section className="relative py-20 md:py-32 px-6 bg-velour-black overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=2000" 
          alt="Gallery Banner" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">Visual Inspiration</span>
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-serif text-velour-cream mb-6">Our <span className="italic">Portfolio</span></h1>
          <p className="text-velour-cream/60 max-w-2xl mx-auto text-lg italic font-serif">
            A curated collection of our finest transformations and the artistry behind Velour Studio.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
