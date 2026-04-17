import { Sparkles } from 'lucide-react';

export default function ServiceQuiz() {
  return (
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
  );
}
