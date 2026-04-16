import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Award, Star, Clock, Search, Video, Navigation, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const HOURS = [
  { day: 'Monday', hours: '10:00 AM - 07:00 PM', status: 'open' },
  { day: 'Tuesday', hours: '10:00 AM - 07:00 PM', status: 'open' },
  { day: 'Wednesday', hours: '10:00 AM - 08:00 PM', status: 'open' },
  { day: 'Thursday', hours: '10:00 AM - 08:00 PM', status: 'open' },
  { day: 'Friday', hours: '09:00 AM - 08:00 PM', status: 'open' },
  { day: 'Saturday', hours: '09:00 AM - 06:00 PM', status: 'open' },
  { day: 'Sunday', hours: 'Closed', status: 'closed' },
];

export default function Contact() {
  return (
    <div className="pt-24">
      {/* OUR STORY */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-velour-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">Our Heritage</span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-velour-cream leading-tight mb-8">
              A Legacy of <span className="italic">Artistry</span>
            </h1>
            <div className="space-y-6 text-velour-cream/70 text-lg leading-relaxed italic font-serif">
              <p>
                Founded in 2014 by Elena Vance, Velour Studio began with a simple mission: to bridge the gap between high-fashion editorial artistry and the personal salon experience.
              </p>
              <p>
                What started as a boutique three-chair studio has evolved into a sanctuary for those who value precision, creativity, and a touch of the extraordinary. Our name, Velour, reflects our commitment to smoothness, luxury, and the multi-dimensional texture of beauty.
              </p>
              <p>
                Today, we continue to push boundaries, training the next generation of artists and ensuring that every client who walks through our doors leaves with a look that is uniquely theirs.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-full overflow-hidden border-8 border-velour-gold/10 p-4">
              <img 
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=1200" 
                alt="Founder Elena Vance" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-10 right-10 bg-velour-gold text-velour-black p-6 rounded-2xl shadow-2xl rotate-12">
              <span className="font-serif text-2xl italic">Elena Vance</span>
              <p className="text-[10px] font-mono uppercase tracking-widest mt-1">Founder & Director</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT & HOURS */}
      <section className="py-32 bg-velour-black/50 border-y border-velour-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif text-velour-cream mb-8">Get in <span className="italic">Touch</span></h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Name</label>
                  <input type="text" className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors" placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Email</label>
                  <input type="email" className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors" placeholder="Your email" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Subject</label>
                <select className="bg-velour-black border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors appearance-none">
                  <option>Booking Inquiry</option>
                  <option>General Feedback</option>
                  <option>Partnership</option>
                  <option>Career Opportunities</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Message</label>
                <textarea rows={5} className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors resize-none" placeholder="How can we help you?" />
              </div>
              <button className="w-full bg-velour-gold text-velour-black py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all shadow-xl">
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Hours & Location */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-velour-black border border-velour-gold/10 p-10 rounded-3xl shadow-2xl mb-12">
              <h3 className="text-2xl font-serif text-velour-gold mb-8 flex items-center gap-3">
                <Clock size={24} /> Opening Hours
              </h3>
              <div className="space-y-4">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between items-center py-3 border-b border-velour-gold/5 last:border-0">
                    <span className="text-velour-cream font-medium">{h.day}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-velour-cream/60 text-sm font-mono">{h.hours}</span>
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        h.status === 'open' ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-red-500"
                      )} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-velour-gold/5 border border-velour-gold/10 p-8 rounded-2xl">
                <MapPin className="text-velour-gold mb-4" size={24} />
                <h4 className="text-velour-cream font-serif text-xl mb-2">Location</h4>
                <p className="text-velour-cream/60 text-sm leading-relaxed mb-6">
                  123 Luxury Lane, Fashion District<br />New York, NY 10001
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-velour-gold hover:text-velour-cream transition-colors"
                >
                  <Navigation size={12} /> Get Directions
                </a>
              </div>
              <div className="bg-velour-gold/5 border border-velour-gold/10 p-8 rounded-2xl">
                <Phone className="text-velour-gold mb-4" size={24} />
                <h4 className="text-velour-cream font-serif text-xl mb-2">Contact</h4>
                <p className="text-velour-cream/60 text-sm leading-relaxed">
                  +1 (212) 555-0198<br />hello@velour.studio
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="h-[500px] w-full bg-velour-black relative grayscale contrast-125">
        <iframe 
          title="Velour Studio Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617543503251!2d-73.985428!3d40.748441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a145!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
          className="w-full h-full border-0"
          loading="lazy"
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-velour-black via-transparent to-velour-black/40" />
      </section>

      {/* FEATURE 2: VIRTUAL CONSULTATION CTA */}
      <section className="py-24 bg-[#1a1717] border-y border-velour-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="w-16 h-16 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold mb-8">
              <Video size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-velour-cream mb-6">Virtual <span className="italic">Consultations</span></h2>
            <p className="text-velour-cream/60 text-lg mb-10 leading-relaxed italic font-serif">
              Can't make it to the studio just yet? Book a 15-minute video consultation with one of our master stylists to discuss your hair goals and get personalized recommendations.
            </p>
            <button className="bg-velour-gold text-velour-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all">
              Book Video Call
            </button>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=600" alt="Consultation 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-12">
              <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=600" alt="Consultation 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 3: FAQ SEARCH */}
      <section className="py-32 bg-velour-black">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-velour-cream mb-12">How can we <span className="italic">help?</span></h2>
          <div className="relative mb-12">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-velour-gold/40" size={20} />
            <input 
              type="text" 
              placeholder="Search our help center..." 
              className="w-full bg-velour-gold/5 border border-velour-gold/20 rounded-full pl-16 pr-8 py-5 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {[
              'Booking & Cancellations',
              'Bridal Services',
              'Product Shipping',
              'Membership Benefits'
            ].map((topic) => (
              <button key={topic} className="p-6 rounded-2xl border border-velour-gold/10 hover:border-velour-gold/40 hover:bg-velour-gold/5 transition-all flex justify-between items-center group">
                <span className="text-velour-cream font-medium">{topic}</span>
                <ArrowRight size={16} className="text-velour-gold opacity-0 group-hover:opacity-100 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL LINKS */}
      <section className="py-24 bg-velour-gold">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <h2 className="text-4xl font-serif text-velour-black mb-12">Connect with <span className="italic">Velour</span></h2>
          <div className="flex gap-8">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Facebook, label: 'Facebook' },
              { icon: Twitter, label: 'Twitter' }
            ].map((social) => (
              <a 
                key={social.label} 
                href="#" 
                className="flex flex-col items-center gap-3 group"
              >
                <div className="w-20 h-20 rounded-full border-2 border-velour-black/20 flex items-center justify-center text-velour-black group-hover:bg-velour-black group-hover:text-velour-gold transition-all duration-500">
                  <social.icon size={32} />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-velour-black font-bold">{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
