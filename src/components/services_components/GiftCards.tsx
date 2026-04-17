import { Gift } from 'lucide-react';

export default function GiftCards() {
  return (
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
  );
}
