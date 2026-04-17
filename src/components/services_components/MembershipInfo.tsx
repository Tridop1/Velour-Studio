import { Crown, Sparkles } from 'lucide-react';

export default function MembershipInfo() {
  return (
    <section className="py-24 bg-velour-gold">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="w-16 h-16 rounded-full bg-velour-black/10 flex items-center justify-center text-velour-black mb-8">
              <Crown size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-velour-black mb-6">The <span className="italic">Velour Elite</span> Membership</h2>
            <p className="text-velour-black/70 text-lg mb-10 leading-relaxed">
              Elevate your beauty routine with our exclusive membership program. For a monthly fee, enjoy priority booking, complimentary treatments, and a permanent discount on all products.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                'Priority Scheduling',
                '10% Off All Retail',
                'Monthly Scalp Ritual',
                'Birthday Gift Box'
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 text-velour-black font-medium">
                  <Sparkles size={16} className="text-velour-black/40" />
                  {benefit}
                </div>
              ))}
            </div>
            <button className="bg-velour-black text-velour-gold px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-cream hover:text-velour-black transition-all">
              Join the Elite
            </button>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200" 
                alt="Membership" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-velour-black p-8 rounded-2xl shadow-2xl">
              <div className="text-velour-gold font-serif text-3xl mb-1">$149</div>
              <div className="text-velour-cream/40 text-[10px] font-mono uppercase tracking-widest">Per Month</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
