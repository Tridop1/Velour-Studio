import { motion } from 'motion/react';
import { Clock, MapPin, Phone, Navigation } from 'lucide-react';
import { cn } from '../../lib/utils';

const HOURS = [
  { day: 'Monday', hours: '10:00 AM - 07:00 PM', status: 'open' },
  { day: 'Tuesday', hours: '10:00 AM - 07:00 PM', status: 'open' },
  { day: 'Wednesday', hours: '10:00 AM - 08:00 PM', status: 'open' },
  { day: 'Thursday', hours: '10:00 AM - 08:00 PM', status: 'open' },
  { day: 'Friday', hours: '09:00 AM - 08:00 PM', status: 'open' },
  { day: 'Saturday', hours: '09:00 AM - 06:00 PM', status: 'open' },
  { day: 'Sunday', hours: 'Closed', status: 'closed' },
];

export default function ContactAndHours() {
  return (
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
  );
}
