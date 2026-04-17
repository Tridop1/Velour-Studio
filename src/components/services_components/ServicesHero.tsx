import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ServicesHero() {
  return (
    <section className="relative py-20 md:py-32 px-6 bg-velour-black overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=2000" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <nav className="flex justify-center gap-2 text-[10px] font-mono uppercase tracking-widest text-velour-gold mb-8">
            <Link to="/" className="hover:text-velour-cream transition-colors">Home</Link>
            <span>/</span>
            <span className="text-velour-cream">Services</span>
          </nav>
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-serif text-velour-cream mb-6">Our <span className="italic">Services</span></h1>
          <p className="text-velour-cream/60 max-w-2xl mx-auto text-lg italic font-serif">
            Explore our curated menu of premium treatments designed to elevate your natural beauty.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
