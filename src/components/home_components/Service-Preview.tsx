import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../../constants';
import { ArrowRight } from 'lucide-react';

export default function ServicePreview() {
    return (
        <section className="py-20 md:py-32 px-6 md:px-12 bg-velour-black">
                <div className="max-w-7xl mx-auto">
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                      <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Exquisite Care</span>
                      <h2 className="text-4xl md:text-6xl font-serif text-velour-cream leading-tight">
                        Our Featured <span className="italic">Treatments</span>
                      </h2>
                    </div>
                    <Link to="/services" className="group flex items-center gap-4 text-velour-gold font-bold tracking-widest uppercase text-sm">
                      View All Services <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                  </div>
        
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES.slice(0, 3).map((service, i) => (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="group relative"
                      >
                        <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-6">
                          <img 
                            src={service.image} 
                            alt={service.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-velour-black via-transparent to-transparent opacity-60" />
                        </div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-2xl font-serif text-velour-cream">{service.name}</h3>
                          <span className="font-mono text-velour-gold text-sm">From ${service.price}</span>
                        </div>
                        <p className="text-velour-cream/60 text-sm leading-relaxed mb-6 line-clamp-2">
                          {service.description}
                        </p>
                        <Link 
                          to="/booking" 
                          className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-velour-gold hover:text-velour-cream transition-colors"
                        >
                          Book This <ArrowRight size={14} />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
    )}