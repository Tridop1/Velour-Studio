import { motion } from 'motion/react';

export default function OurStory() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-velour-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">Our Heritage</span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-velour-cream leading-tight mb-8">
            A Legacy of <span className="italic">Artistry</span>
          </h1>
          <div className="space-y-6 text-velour-cream/70 text-lg leading-relaxed italic font-serif">
            <p>
              Founded in 2014 by Elena Vance, Velour Studio began with a simple mission: to bridge the gap between high-fashion editorial artistry and the personal salon experience.
            </p>
            <p>
              What started as a boutique three-chair studio has evolved into a sanctuary for those who value precision, creativity, and a touch of the extraordinary. Our name, Velour, reflects our commitment to smoothness, luxury, and the multi-dimensional texture of beauty.
            </p>
            <p>
              Today, we continue to push boundaries, training the next generation of artists and ensuring that every client who walks through our doors leaves with a look that is uniquely theirs.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-full overflow-hidden border-8 border-velour-gold/10 p-4">
            <img 
              src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=1200" 
              alt="Founder Elena Vance" 
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute top-10 right-10 bg-velour-gold text-velour-black p-6 rounded-2xl shadow-2xl rotate-12">
            <span className="font-serif text-2xl italic">Elena Vance</span>
            <p className="text-[10px] font-mono uppercase tracking-widest mt-1">Founder & Director</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
