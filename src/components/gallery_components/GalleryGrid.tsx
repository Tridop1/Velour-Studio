import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { GALLERY } from '../../constants';
import { GalleryItem } from '../../types';
import { cn } from '../../lib/utils';

const CATEGORIES = ['All', 'Hair', 'Color', 'Nails', 'Bridal', 'Interior'];

interface GalleryGridProps {
  onImageSelect: (item: GalleryItem) => void;
}

export default function GalleryGrid({ onImageSelect }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredGallery = activeCategory === 'All' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === activeCategory);

  return (
    <>
      {/* FILTER BAR */}
      <section className="sticky top-[72px] z-30 bg-velour-black/80 backdrop-blur-md border-y border-velour-gold/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all",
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

      {/* MASONRY GRID */}
      <section className="py-24 px-6 md:px-12 bg-velour-black">
        <div className="max-w-7xl mx-auto">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, i) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl break-inside-avoid"
                  onClick={() => onImageSelect(item)}
                >
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-velour-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-velour-gold font-mono text-[10px] uppercase tracking-widest mb-2 block">{item.category}</span>
                      <h3 className="text-2xl font-serif text-velour-cream mb-1">{item.title}</h3>
                      <p className="text-velour-cream/60 text-xs italic">By {item.stylist}</p>
                    </div>
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-velour-gold/20 backdrop-blur-md flex items-center justify-center text-velour-gold opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={18} />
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
