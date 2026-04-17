import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock } from 'lucide-react';
import { SERVICES } from '../../constants';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';

const CATEGORIES = ['All', 'Hair', 'Color', 'Nails', 'Skin', 'Bridal', 'Packages'];

export default function ServiceGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <>
      <section className="sticky top-[64px] md:top-[72px] z-30 bg-velour-black/80 backdrop-blur-md border-y border-velour-gold/10 py-4 md:py-6 px-6 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all whitespace-nowrap",
                activeCategory === cat 
                  ? "bg-velour-gold text-velour-black shadow-lg" 
                  : "text-velour-cream/60 hover:text-velour-gold border border-velour-gold/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="pt-24 pb-12 px-6 md:px-12 bg-velour-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-velour-black/40 border border-velour-gold/10 rounded-2xl overflow-hidden group hover:border-velour-gold/40 transition-all"
                >
                  <div className="aspect-video overflow-hidden">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-mono text-velour-gold uppercase tracking-widest px-3 py-1 border border-velour-gold/20 rounded-full">
                        {service.category}
                      </span>
                      <div className="flex items-center gap-1 text-velour-cream/40 text-[10px] font-mono uppercase tracking-widest">
                        <Clock size={12} /> {service.duration}
                      </div>
                    </div>
                    <h3 className="text-2xl font-serif text-velour-cream mb-3">{service.name}</h3>
                    <p className="text-velour-cream/60 text-sm mb-8 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-velour-gold/10">
                      <span className="text-xl font-serif text-velour-gold">From ${service.price}</span>
                      <Link 
                        to="/booking" 
                        className="bg-velour-gold text-velour-black px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-velour-blush transition-all"
                      >
                        Book This
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
