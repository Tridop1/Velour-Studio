import { motion } from 'motion/react';
import { Star, Instagram, Twitter, Linkedin, Award, Heart, Sparkles, Camera, Scissors, Palette, ExternalLink } from 'lucide-react';
import { TEAM } from '../constants';
import { Link } from 'react-router-dom';

export default function Team() {
  return (
    <div className="pt-24">
      {/* PAGE HERO */}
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

      {/* TEAM GRID */}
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

      {/* CULTURE SECTION */}
      <section className="py-32 bg-velour-black/50 border-y border-velour-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: Award, title: 'Unmatched Skill', text: 'Our artists undergo continuous training at global fashion capitals to bring you the latest techniques.' },
              { icon: Sparkles, title: 'Boundless Creativity', text: 'We view every client as a unique canvas, crafting personalized looks that push the boundaries of beauty.' },
              { icon: Heart, title: 'Genuine Care', text: 'Beyond the artistry, we pride ourselves on creating a warm, inclusive space where you feel truly seen.' }
            ].map((item, i) => (
              <div key={i} className="text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border border-velour-gold/30 flex items-center justify-center text-velour-gold mb-8">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-serif text-velour-cream mb-4">{item.title}</h3>
                <p className="text-velour-cream/60 text-sm leading-relaxed italic">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WE'RE HIRING */}
      <section className="py-24 bg-velour-gold">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-serif text-velour-black mb-4">Join the <span className="italic">Velour Family</span></h2>
            <p className="text-velour-black/70 max-w-xl">
              Are you a passionate beauty professional looking for an elite environment to grow your career? We're always looking for exceptional talent.
            </p>
          </div>
          <Link 
            to="/contact"
            className="bg-velour-black text-velour-gold px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-velour-cream hover:text-velour-black transition-all shadow-2xl shrink-0"
          >
            Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
}
