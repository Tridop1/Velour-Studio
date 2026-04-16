import { motion } from 'motion/react';
import { Link } from 'react-router-dom';


export default function Hero() {
    return (
        <section className="relative min-h-screen w-full flex items-center overflow-hidden pt-[100px] md:pt-[120px]">
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] w-full h-full">
                  {/* Hero Content */}
                  <div className="flex flex-col justify-center px-6 md:px-[60px] py-12 md:py-[60px] relative z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    >
                      <span className="text-velour-blush font-mono text-[10px] tracking-[4px] uppercase mb-5 block">
                        Premium Hair & Beauty Experience
                      </span>
                      <h1 className="text-[42px] sm:text-[54px] md:text-[64px] lg:text-[82px] font-serif text-velour-cream leading-[1.1] lg:leading-[0.95] font-light mb-8">
                        Where every look <br />
                        <span className="italic text-velour-gold">tells your story.</span>
                      </h1>
                      <p className="max-w-[400px] text-[14px] leading-[1.8] text-velour-cream/60 mb-10">
                        High-fashion editorial grooming meets the warmth of your favorite neighborhood gem. We specialize in precision cuts, bespoke color, and luxury skin rituals.
                      </p>
                      
                      <div className="flex gap-6 md:gap-10 border-t border-velour-gold/20 pt-[30px] mb-12">
                        <div>
                          <div className="font-serif text-xl md:text-[28px] text-velour-gold">12+</div>
                          <div className="text-[9px] md:text-[10px] uppercase tracking-[1px]">Expert Artists</div>
                        </div>
                        <div>
                          <div className="font-serif text-xl md:text-[28px] text-velour-gold">08</div>
                          <div className="text-[9px] md:text-[10px] uppercase tracking-[1px]">Design Awards</div>
                        </div>
                      </div>
        
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4 md:gap-6">
                        <Link 
                          to="/booking"
                          className="bg-velour-gold text-velour-black px-12 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-velour-blush transition-all shadow-2xl text-center"
                        >
                          Book Now
                        </Link>
                        <Link 
                          to="/services"
                          className="border border-velour-gold/30 text-velour-gold px-12 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-velour-gold hover:text-velour-black transition-all text-center"
                        >
                          View Menu
                        </Link>
                      </div>
                    </motion.div>
                  </div>
        
                  {/* Hero Visual */}
                  <div className="relative bg-gradient-to-br from-[#1a1717] to-velour-black flex items-center justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-velour-gold/20 min-h-[400px] md:min-h-[500px] lg:min-h-full">
                    <div className="w-[85%] md:w-[80%] h-[75%] md:h-[70%] border border-velour-gold relative flex items-center justify-center img-box-shadow">
                      <img 
                        src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1200" 
                        alt="Salon Ambience" 
                        className="w-full h-full object-cover opacity-80"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute -bottom-8 md:-bottom-10 right-0 font-serif italic text-2xl md:text-[32px] text-velour-gold">
                        Editorial '24
                      </div>
                    </div>
                  </div>
                </div>
        
                {/* Floating Service Card */}
                <div className="hidden xl:block absolute bottom-[160px] right-[400px] w-[220px] bg-[#1a1717]/90 border border-velour-gold/30 p-[25px] backdrop-blur-md z-20">
                  <h3 className="font-serif text-[18px] text-velour-gold mb-[10px]">Signature Balayage</h3>
                  <p className="text-[12px] line-height-[1.6] text-velour-cream/70 mb-[15px]">
                    A bespoke hand-painted technique for effortless, sun-kissed dimension.
                  </p>
                  <div className="font-mono text-[11px] text-velour-blush uppercase">FROM $240 / 180 MIN</div>
                </div>
        
                {/* Scroll Indicator */}
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute bottom-10 left-6 md:left-[60px] flex flex-col items-center gap-2 z-20"
                >
                  <div className="w-px h-12 bg-gradient-to-b from-velour-gold to-transparent" />
                </motion.div>
              </section>
    )};