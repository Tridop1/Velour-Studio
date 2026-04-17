import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <section className="py-24 bg-velour-gold">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-velour-black mb-10">Ready for your <span className="italic">transformation?</span></h2>
        <Link 
          to="/booking"
          className="inline-block bg-velour-black text-velour-gold px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-velour-cream hover:text-velour-black transition-all shadow-2xl"
        >
          Book Your Appointment
        </Link>
      </div>
    </section>
  );
}
