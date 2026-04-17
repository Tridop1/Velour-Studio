import { Play, Instagram } from 'lucide-react';

export default function VideoReel() {
  return (
    <section className="py-32 bg-velour-black/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">Behind the Scenes</span>
            <h2 className="text-4xl md:text-6xl font-serif text-velour-cream leading-tight mb-8">
              Experience the <span className="italic">Process</span>
            </h2>
            <p className="text-velour-cream/60 text-lg leading-relaxed mb-10 italic font-serif">
              Take a look inside our studio and see our artists in action. From initial consultation to the final reveal, we document the journey of beauty.
            </p>
            <div className="flex gap-6">
              <a href="#" className="flex items-center gap-3 text-velour-gold font-bold tracking-widest uppercase text-xs hover:text-velour-cream transition-colors">
                <Instagram size={20} /> Watch Reels
              </a>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200" 
              alt="Video Thumbnail" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-velour-black/40 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-velour-gold flex items-center justify-center text-velour-black shadow-2xl group-hover:scale-110 transition-transform">
                <Play size={32} className="fill-velour-black ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
