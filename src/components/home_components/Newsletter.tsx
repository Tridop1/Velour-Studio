import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-velour-black border-t border-velour-gold/10">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold mx-auto mb-8">
          <Mail size={24} />
        </div>
        <h2 className="text-4xl font-serif text-velour-cream mb-6">Join the <span className="italic">Velour Elite</span></h2>
        <p className="text-velour-cream/60 text-lg mb-10 italic font-serif">
          Subscribe to receive exclusive editorial tips, early access to bookings, and a <span className="text-velour-gold">10% welcome gift</span> on your first visit.
        </p>
        <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-grow bg-transparent border border-velour-gold/20 rounded-full px-8 py-5 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors"
          />
          <button className="bg-velour-gold text-velour-black px-12 py-5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-velour-blush transition-all shadow-xl">
            Subscribe
          </button>
        </form>
        <p className="text-[10px] font-mono text-velour-cream/20 uppercase tracking-widest mt-6">
          By subscribing, you agree to our privacy policy and terms of service.
        </p>
      </div>
    </section>
  );
}
