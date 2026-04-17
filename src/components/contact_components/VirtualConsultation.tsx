import { Video, Search, ArrowRight } from 'lucide-react';

export default function VirtualConsultation() {
  return (
    <>
      <section className="py-24 bg-[#1a1717] border-y border-velour-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="w-16 h-16 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold mb-8">
              <Video size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-velour-cream mb-6">Virtual <span className="italic">Consultations</span></h2>
            <p className="text-velour-cream/60 text-lg mb-10 leading-relaxed italic font-serif">
              Can't make it to the studio just yet? Book a 15-minute video consultation with one of our master stylists to discuss your hair goals and get personalized recommendations.
            </p>
            <button className="bg-velour-gold text-velour-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all">
              Book Video Call
            </button>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=600" alt="Consultation 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-12">
              <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=600" alt="Consultation 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 3: FAQ SEARCH */}
      <section className="py-32 bg-velour-black">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-velour-cream mb-12">How can we <span className="italic">help?</span></h2>
          <div className="relative mb-12">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-velour-gold/40" size={20} />
            <input 
              type="text" 
              placeholder="Search our help center..." 
              className="w-full bg-velour-gold/5 border border-velour-gold/20 rounded-full pl-16 pr-8 py-5 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {[
              'Booking & Cancellations',
              'Bridal Services',
              'Product Shipping',
              'Membership Benefits'
            ].map((topic) => (
              <button key={topic} className="p-6 rounded-2xl border border-velour-gold/10 hover:border-velour-gold/40 hover:bg-velour-gold/5 transition-all flex justify-between items-center group">
                <span className="text-velour-cream font-medium">{topic}</span>
                <ArrowRight size={16} className="text-velour-gold opacity-0 group-hover:opacity-100 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
