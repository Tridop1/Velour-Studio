import { motion } from 'motion/react';
import { ArrowRight, Star, Instagram, Play, Sparkles, Mail, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../constants';
import { cn } from '../lib/utils';
import Hero from '../components/home_components/Hero';
import ServicePreview from '../components/home_components/Service-Preview';
import StyleistSpotlight from '../components/home_components/StyleistSpotlight';
import AboutTeaser from '../components/home_components/AboutTeaser';

export default function Home() {
  return (
    <div className="overflow-hidden relative">
      <div className="diagonal-line" />
      
      {/* HERO SECTION */}
      <Hero/>

      {/* MARQUEE TICKER */}
      <div className="relative z-20 bg-velour-black py-[15px] overflow-hidden border-y border-velour-cream/10">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex gap-10 font-mono text-[12px] uppercase tracking-[2px] text-velour-blush/80 mx-5">
              <span>• HAIR</span><span>• COLOR</span><span>• EXTENSIONS</span><span>• NAILS</span><span>• FACIALS</span><span>• WAXING</span><span>• BRIDAL</span><span>• BALAYAGE</span>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES PREVIEW */}
      <ServicePreview/>

      {/* FEATURE 1: STYLIST SPOTLIGHT */}
      <StyleistSpotlight/>

      {/* ABOUT TEASER */}
      <AboutTeaser/>

      {/* FEATURE 2: SERVICE QUIZ TEASER */}
      <section className="py-20 bg-velour-gold">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-serif text-velour-black mb-6">Not sure where to <span className="italic">start?</span></h2>
              <p className="text-velour-black/70 text-lg mb-8">
                Take our 2-minute style quiz to find the perfect service and stylist tailored to your hair type and aesthetic goals.
              </p>
              <button className="bg-velour-black text-velour-gold px-12 py-5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-velour-cream hover:text-velour-black transition-all shadow-xl">
                Start Style Quiz
              </button>
            </div>
            <div className="relative w-full md:w-1/3 aspect-square bg-velour-black/10 rounded-full flex items-center justify-center border-2 border-velour-black/5">
              <div className="absolute inset-0 animate-pulse bg-velour-black/5 rounded-full" />
              <Sparkles size={80} className="text-velour-black opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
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

      {/* INSTAGRAM GRID */}
      <section className="py-20 md:py-32 bg-velour-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif text-velour-cream mb-6">Follow Our <span className="italic">Journey</span></h2>
            <a href="#" className="inline-flex items-center gap-2 text-velour-gold font-bold tracking-widest uppercase text-sm hover:text-velour-cream transition-colors">
              <Instagram size={20} /> @velour.studio
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square relative group overflow-hidden rounded-xl">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 1000000}?auto=format&fit=crop&q=80&w=400`} 
                  alt="Instagram post" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-velour-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram size={24} className="text-velour-gold" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 bg-velour-gold">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-serif text-velour-black mb-10">Ready for your <span className="italic">transformation?</span></h2>
          <Link 
            to="/booking"
            className="inline-block bg-velour-black text-velour-gold px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-velour-cream hover:text-velour-black transition-all shadow-2xl"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>

      {/* FEATURE 3: NEWSLETTER SIGNUP */}
      <section className="py-24 bg-velour-black border-t border-velour-gold/10">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold mx-auto mb-8">
            <Mail size={24} />
          </div>
          <h2 className="text-4xl font-serif text-velour-cream mb-6">Join the <span className="italic">Velour Elite</span></h2>
          <p className="text-velour-cream/60 text-lg mb-10 italic font-serif">
            Subscribe to receive exclusive editorial tips, early access to bookings, and a <span className="text-velour-gold">10% welcome gift</span> on your first visit.
          </p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-transparent border border-velour-gold/20 rounded-full px-8 py-5 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors"
            />
            <button className="bg-velour-gold text-velour-black px-12 py-5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-velour-blush transition-all shadow-xl">
              Subscribe
            </button>
          </form>
          <p className="text-[10px] font-mono text-velour-cream/20 uppercase tracking-widest mt-6">
            By subscribing, you agree to our privacy policy and terms of service.
          </p>
        </div>
      </section>
    </div>
  );
}
