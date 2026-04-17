import { motion } from 'motion/react';
import { Star, Instagram, Camera, Scissors, Palette, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM } from '../../constants';

export default function TeamGrid() {
  return (
    <section className="py-32 px-6 md:px-12 bg-velour-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((stylist, i) => (
            <motion.div
              key={stylist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-2xl">
                <img 
                  src={stylist.image} 
                  alt={stylist.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-velour-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-velour-gold font-mono text-[10px] uppercase tracking-widest mb-1">{stylist.experience} Exp.</span>
                    <div className="flex items-center gap-1 text-velour-cream text-xs">
                      <Star size={12} className="fill-velour-gold text-velour-gold" />
                      <span>{stylist.rating}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a href="#" className="text-velour-cream/60 hover:text-velour-gold transition-colors"><Instagram size={18} /></a>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-velour-cream mb-1">{stylist.name}</h3>
              <p className="text-velour-gold font-mono text-[10px] uppercase tracking-widest mb-4">{stylist.role}</p>
              <p className="text-velour-cream/60 text-sm mb-6 leading-relaxed line-clamp-3 italic">
                "{stylist.bio}"
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {stylist.specialties.map((spec) => (
                  <span key={spec} className="text-[9px] font-mono text-velour-cream/40 uppercase tracking-widest px-2 py-1 border border-velour-gold/10 rounded-md flex items-center gap-1.5">
                    {spec.toLowerCase().includes('color') && <Palette size={10} className="text-velour-gold" />}
                    {spec.toLowerCase().includes('cut') && <Scissors size={10} className="text-velour-gold" />}
                    {spec.toLowerCase().includes('style') && <Sparkles size={10} className="text-velour-gold" />}
                    {spec}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <Link 
                  to="/booking"
                  className="flex-grow inline-block text-center bg-velour-gold text-velour-black py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-velour-blush transition-all"
                >
                  Book Now
                </Link>
                <Link 
                  to="/gallery"
                  className="w-12 h-12 flex items-center justify-center border border-velour-gold/30 text-velour-gold rounded-full hover:bg-velour-gold hover:text-velour-black transition-all group"
                  title="View Portfolio"
                >
                  <Camera size={18} className="group-hover:scale-110 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
