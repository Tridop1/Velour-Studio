import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2, Play, Instagram, ArrowRight, Share2, ShoppingBag, Eye, EyeOff } from 'lucide-react';
import { GALLERY } from '../constants';
import { GalleryItem } from '../types';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const CATEGORIES = ['All', 'Hair', 'Color', 'Nails', 'Bridal', 'Interior'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [showBefore, setShowBefore] = useState(false);

  const filteredGallery = activeCategory === 'All' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24">
      {/* PAGE HERO */}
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
                  onClick={() => setSelectedImage(item)}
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

      {/* VIDEO REEL */}
      <section className="py-32 bg-velour-black/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">Behind the Scenes</span>
              <h2 className="text-4xl md:text-6xl font-serif text-velour-cream leading-tight mb-8">
                Experience the <span className="italic">Process</span>
              </h2>
              <p className="text-velour-cream/60 text-lg leading-relaxed mb-10 italic font-serif">
                Take a look inside our studio and see our artists in action. From initial consultation to the final reveal, we document the journey of beauty.
              </p>
              <div className="flex gap-6">
                <a href="#" className="flex items-center gap-3 text-velour-gold font-bold tracking-widest uppercase text-xs hover:text-velour-cream transition-colors">
                  <Instagram size={20} /> Watch Reels
                </a>
              </div>
            </div>
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200" 
                alt="Video Thumbnail" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-velour-black/40 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-velour-gold flex items-center justify-center text-velour-black shadow-2xl group-hover:scale-110 transition-transform">
                  <Play size={32} className="fill-velour-black ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-velour-black/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-velour-gold hover:text-velour-cream transition-colors z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex flex-col md:flex-row gap-12 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex-grow h-full flex items-center justify-center relative group/img">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={showBefore ? 'before' : 'after'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    src={showBefore ? "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200" : selectedImage.url} 
                    alt={selectedImage.title} 
                    className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                {/* FEATURE 2: BEFORE/AFTER TOGGLE */}
                <button 
                  onClick={() => setShowBefore(!showBefore)}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-velour-black/60 backdrop-blur-md border border-velour-gold/30 px-6 py-3 rounded-full text-velour-gold text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-velour-gold hover:text-velour-black transition-all"
                >
                  {showBefore ? <Eye size={14} /> : <EyeOff size={14} />}
                  {showBefore ? 'Show After' : 'Show Before'}
                </button>
              </div>
              <div className="w-full md:w-80 shrink-0 text-left">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-velour-gold font-mono text-xs uppercase tracking-widest">{selectedImage.category}</span>
                  
                  {/* FEATURE 3: SOCIAL SHARING */}
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full border border-velour-gold/20 flex items-center justify-center text-velour-gold hover:bg-velour-gold hover:text-velour-black transition-all">
                      <Share2 size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-full border border-velour-gold/20 flex items-center justify-center text-velour-gold hover:bg-velour-gold hover:text-velour-black transition-all">
                      <Instagram size={14} />
                    </button>
                  </div>
                </div>
                <h3 className="text-4xl font-serif text-velour-cream mb-4">{selectedImage.title}</h3>
                <div className="h-px bg-velour-gold/20 w-full mb-6" />
                
                {/* FEATURE 1: SHOP THE LOOK */}
                <div className="mb-8">
                  <p className="text-velour-cream/40 text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <ShoppingBag size={12} /> Shop the Look
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      { name: 'Signature Balayage', price: '250' },
                      { name: 'Olaplex Treatment', price: '50' }
                    ].map((s, i) => (
                      <div key={i} className="flex justify-between items-center bg-velour-gold/5 p-3 rounded-xl border border-velour-gold/10">
                        <span className="text-velour-cream text-xs">{s.name}</span>
                        <span className="text-velour-gold font-mono text-[10px]">${s.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold">
                    <Play size={20} className="fill-velour-gold" />
                  </div>
                  <div>
                    <p className="text-velour-cream/40 text-[10px] uppercase tracking-widest">Stylist</p>
                    <p className="text-velour-cream font-medium">{selectedImage.stylist}</p>
                  </div>
                </div>
                <Link 
                  to="/booking"
                  className="w-full inline-block text-center bg-velour-gold text-velour-black py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all"
                >
                  Book Similar Look
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA BANNER */}
      <section className="py-24 bg-velour-gold">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-serif text-velour-black mb-10">Love what you see? <span className="italic">Book your transformation.</span></h2>
          <Link 
            to="/booking"
            className="inline-block bg-velour-black text-velour-gold px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-velour-cream hover:text-velour-black transition-all shadow-2xl"
          >
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
}
