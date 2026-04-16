import { Link } from "react-router-dom";
import { Star, Sparkles } from "lucide-react";

export default function StyleistSpotlight() {
    return (
        <section className="py-20 bg-velour-black/30">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="bg-[#1a1717] border border-velour-gold/10 rounded-[40px] overflow-hidden flex flex-col lg:flex-row items-center">
                    <div className="w-full lg:w-1/2 aspect-square lg:aspect-auto lg:h-[600px]">
                        <img
                            src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800"
                            alt="Stylist of the Month"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                        />
                    </div>
                    <div className="w-full lg:w-1/2 p-12 md:p-20">
                        <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block flex items-center gap-2">
                            <Sparkles size={14} /> Stylist Spotlight
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-velour-cream mb-6">Meet <span className="italic">Marcus Thorne</span></h2>
                        <p className="text-velour-cream/60 text-lg italic font-serif mb-8 leading-relaxed">
                            "My passion lies in the intersection of architectural precision and natural movement. This month, I'm focusing on bespoke copper tones that catch the spring light."
                        </p>
                        <div className="flex flex-col gap-4 mb-10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full border border-velour-gold/20 flex items-center justify-center text-velour-gold">
                                    <Star size={20} />
                                </div>
                                <div>
                                    <div className="text-velour-cream font-bold text-sm uppercase tracking-widest">Master Colorist</div>
                                    <div className="text-velour-cream/40 text-[10px] uppercase tracking-widest">10+ Years Experience</div>
                                </div>
                            </div>
                        </div>
                        <Link
                            to="/booking"
                            className="inline-block bg-velour-gold text-velour-black px-10 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-velour-blush transition-all"
                        >
                            Book with Marcus
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}