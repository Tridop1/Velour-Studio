import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function AboutTeaser() {
    return (
        <section className="py-20 md:py-32 bg-velour-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" 
                alt="Stylist at work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-velour-gold p-8 rounded-2xl hidden md:flex flex-col justify-center shadow-2xl">
              <span className="text-velour-black font-serif text-5xl mb-2">12+</span>
              <p className="text-velour-black/80 font-mono text-[10px] uppercase tracking-widest leading-tight">
                Years of excellence in high-fashion styling
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">Our Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-serif text-velour-cream leading-tight mb-8">
              Artistry in every <span className="italic">detail.</span>
            </h2>
            <p className="text-velour-cream/70 text-lg leading-relaxed mb-10 italic font-serif">
              "We believe that beauty is an individual journey. At Velour, we don't just provide services; we craft experiences that reflect your unique essence and elevate your confidence."
            </p>
            
            <div className="grid grid-cols-3 gap-8 mb-12">
              {[
                { label: 'Clients Served', val: '5k+' },
                { label: 'Awards Won', val: '18' },
                { label: 'Stylists', val: '12' }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-serif text-velour-gold mb-1">{stat.val}</div>
                  <div className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <Link 
              to="/contact"
              className="inline-block bg-velour-cream text-velour-black px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-velour-gold transition-all"
            >
              Learn Our Story
            </Link>
          </motion.div>
        </div>
      </section>
    )}