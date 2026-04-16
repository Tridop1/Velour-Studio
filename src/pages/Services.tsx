import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Clock, DollarSign, ChevronDown, ChevronUp, Gift, Crown, Sparkles } from 'lucide-react';
import { SERVICES } from '../constants';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const CATEGORIES = ['All', 'Hair', 'Color', 'Nails', 'Skin', 'Bridal', 'Packages'];

const FAQS = [
  { q: "Do I need to book in advance?", a: "We highly recommend booking at least 1-2 weeks in advance for weekends and evenings. However, we do occasionally have last-minute openings." },
  { q: "What if I'm late for my appointment?", a: "We offer a 15-minute grace period. If you are later than 15 minutes, we may need to shorten your service or reschedule to ensure our next client isn't delayed." },
  { q: "Do you offer services for children?", a: "We specialize in adult grooming and high-fashion styling. We welcome children aged 12 and up for standard services." },
  { q: "What is your cancellation policy?", a: "We require 24 hours notice for cancellations. Cancellations with less than 24 hours notice may be subject to a 50% service fee." },
  { q: "Do you offer bridal consultations?", a: "Yes, all bridal packages include a comprehensive consultation and trial session to ensure your look is perfect." },
  { q: "Can I bring a guest to my appointment?", a: "To maintain our serene atmosphere and ensure safety, we ask that you do not bring guests or children who are not receiving services." },
  { q: "What products do you use?", a: "We exclusively use premium, professional-grade products including Oribe, Kérastase, and our own signature Velour line." },
  { q: "Is there parking available?", a: "Yes, we offer complimentary valet parking for all clients at our main entrance." }
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [sliderPos, setSliderPos] = useState(50);

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <div className="pt-24">
      {/* PAGE HERO */}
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

      {/* CATEGORY TABS */}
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

      {/* SERVICE GRID */}
      <section className="py-24 px-6 md:px-12 bg-velour-black">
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

          {/* FEATURE 1: SERVICE ADD-ONS */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Enhance Your Experience</span>
              <h2 className="text-3xl md:text-5xl font-serif text-velour-cream">Service <span className="italic">Add-ons</span></h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Scalp Massage', price: '25', duration: '15m' },
                { name: 'Deep Conditioning', price: '45', duration: '20m' },
                { name: 'Keratin Express', price: '85', duration: '45m' },
                { name: 'Paraffin Wax', price: '20', duration: '10m' }
              ].map((addon, i) => (
                <div key={i} className="bg-velour-gold/5 border border-velour-gold/10 p-6 rounded-2xl flex justify-between items-center group hover:bg-velour-gold/10 transition-all">
                  <div>
                    <h4 className="text-velour-cream font-medium mb-1">{addon.name}</h4>
                    <span className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">{addon.duration}</span>
                  </div>
                  <div className="text-velour-gold font-serif text-lg">${addon.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE/AFTER SLIDER */}
      <section className="py-32 bg-velour-black/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Transformations</span>
            <h2 className="text-4xl md:text-6xl font-serif text-velour-cream">The Velour <span className="italic">Effect</span></h2>
          </div>

          <div className="max-w-4xl mx-auto relative aspect-video rounded-3xl overflow-hidden shadow-2xl group">
            {/* After Image */}
            <img 
              src="https://images.unsplash.com/photo-1620331126064-8189b71333b2?auto=format&fit=crop&q=80&w=1200" 
              alt="After" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Before Image */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200" 
                alt="Before" 
                className="absolute inset-0 w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Slider Control */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPos} 
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
            
            <div 
              className="absolute top-0 bottom-0 w-1 bg-velour-gold z-10 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-velour-gold rounded-full flex items-center justify-center shadow-xl">
                <div className="flex gap-1">
                  <div className="w-1 h-4 bg-velour-black/30 rounded-full" />
                  <div className="w-1 h-4 bg-velour-black/30 rounded-full" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 bg-velour-black/60 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest text-velour-cream pointer-events-none">
              Before
            </div>
            <div className="absolute bottom-6 right-6 bg-velour-gold px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest text-velour-black pointer-events-none">
              After
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-32 bg-velour-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Curated Experiences</span>
              <h2 className="text-4xl md:text-6xl font-serif text-velour-cream">Luxury <span className="italic">Packages</span></h2>
            </div>
            <p className="text-velour-cream/60 max-w-sm text-sm italic">
              Indulge in our bundled experiences for the ultimate transformation and value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'The Glow Up', price: '350', oldPrice: '420', items: ['Full Balayage', 'Signature Cut', 'Hydrating Treatment', 'Blowout'] },
              { name: 'Bridal Bliss', price: '550', oldPrice: '680', items: ['Bridal Trial', 'Wedding Day Hair', 'Wedding Day Makeup', 'Champagne Service'] },
              { name: 'VIP Monthly', price: '200', oldPrice: '280', items: ['2 Blowouts', '1 Express Facial', '1 Gel Manicure', '10% Off Products'] }
            ].map((pkg, i) => (
              <div key={i} className="bg-velour-black border border-velour-gold/20 p-10 rounded-3xl flex flex-col hover:border-velour-gold transition-all group">
                <h3 className="text-3xl font-serif text-velour-cream mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-3 mb-8">
                  <span className="text-4xl font-serif text-velour-gold">${pkg.price}</span>
                  <span className="text-velour-cream/30 line-through text-sm">${pkg.oldPrice}</span>
                </div>
                <ul className="flex flex-col gap-4 mb-12 flex-grow">
                  {pkg.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-velour-cream/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-velour-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/booking" className="w-full bg-velour-cream text-velour-black py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-gold transition-all text-center">
                  Book Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE 2: MEMBERSHIP INFO */}
      <section className="py-24 bg-velour-gold">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="w-16 h-16 rounded-full bg-velour-black/10 flex items-center justify-center text-velour-black mb-8">
                <Crown size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-velour-black mb-6">The <span className="italic">Velour Elite</span> Membership</h2>
              <p className="text-velour-black/70 text-lg mb-10 leading-relaxed">
                Elevate your beauty routine with our exclusive membership program. For a monthly fee, enjoy priority booking, complimentary treatments, and a permanent discount on all products.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  'Priority Scheduling',
                  '10% Off All Retail',
                  'Monthly Scalp Ritual',
                  'Birthday Gift Box'
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3 text-velour-black font-medium">
                    <Sparkles size={16} className="text-velour-black/40" />
                    {benefit}
                  </div>
                ))}
              </div>
              <button className="bg-velour-black text-velour-gold px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-cream hover:text-velour-black transition-all">
                Join the Elite
              </button>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200" 
                  alt="Membership" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-velour-black p-8 rounded-2xl shadow-2xl">
                <div className="text-velour-gold font-serif text-3xl mb-1">$149</div>
                <div className="text-velour-cream/40 text-[10px] font-mono uppercase tracking-widest">Per Month</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 3: GIFT CARD SECTION */}
      <section className="py-32 bg-velour-black border-y border-velour-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <div className="w-16 h-16 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold mx-auto mb-8">
            <Gift size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-velour-cream mb-8">Give the Gift of <span className="italic">Luxury</span></h2>
          <p className="text-velour-cream/60 text-lg max-w-2xl mx-auto mb-12 italic font-serif">
            Perfect for any occasion. Our digital gift cards can be sent instantly and used for any service or product at Velour Studio.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['50', '100', '250', '500'].map((amount) => (
              <button key={amount} className="w-32 h-32 rounded-2xl border border-velour-gold/20 flex flex-col items-center justify-center gap-2 hover:bg-velour-gold hover:text-velour-black transition-all group">
                <span className="text-[10px] font-mono uppercase tracking-widest text-velour-gold group-hover:text-velour-black/60">USD</span>
                <span className="text-3xl font-serif">${amount}</span>
              </button>
            ))}
          </div>
          <button className="mt-12 bg-velour-gold text-velour-black px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all shadow-xl">
            Purchase Gift Card
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-velour-black/50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif text-velour-cream mb-6">Common <span className="italic">Questions</span></h2>
            <p className="text-velour-cream/60 text-sm">Everything you need to know before your visit.</p>
          </div>

          <div className="flex flex-col gap-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-velour-gold/10 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-velour-gold/5 transition-colors"
                >
                  <span className="text-velour-cream font-medium">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="text-velour-gold" /> : <ChevronDown className="text-velour-gold" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-velour-cream/60 text-sm leading-relaxed border-t border-velour-gold/5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
