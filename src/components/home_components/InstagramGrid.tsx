import { Instagram } from 'lucide-react';

export default function InstagramGrid() {
  return (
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
  );
}
