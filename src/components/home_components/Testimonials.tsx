import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../../constants';

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-velour-black/50 border-y border-velour-gold/10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-8 block">Client Love</span>
        
        <div className="relative">
          {TESTIMONIALS.slice(0, 1).map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-velour-gold text-velour-gold" />
                ))}
              </div>
              <blockquote className="text-2xl md:text-4xl font-serif text-velour-cream leading-relaxed mb-12 italic">
                "{t.text}"
              </blockquote>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-velour-gold/30" referrerPolicy="no-referrer" />
                <div className="text-left">
                  <div className="text-velour-cream font-bold tracking-widest uppercase text-sm">{t.name}</div>
                  <div className="text-velour-gold font-mono text-[10px] uppercase tracking-widest">{t.service}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
