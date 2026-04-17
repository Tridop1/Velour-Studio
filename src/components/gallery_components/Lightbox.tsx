import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Instagram, Share2, ShoppingBag, Eye, EyeOff } from 'lucide-react';
import { GalleryItem } from '../../types';
import { Link } from 'react-router-dom';

interface LightboxProps {
  selectedImage: GalleryItem | null;
  onClose: () => void;
}

export default function Lightbox({ selectedImage, onClose }: LightboxProps) {
  const [showBefore, setShowBefore] = useState(false);

  return (
    <AnimatePresence>
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-velour-black/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
          onClick={onClose}
        >
          <button 
            className="absolute top-8 right-8 text-velour-gold hover:text-velour-cream transition-colors z-10"
            onClick={onClose}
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
  );
}
