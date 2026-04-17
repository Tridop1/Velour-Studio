import { Link } from 'react-router-dom';

export default function HiringSection() {
  return (
    <section className="py-24 bg-velour-gold">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-serif text-velour-black mb-4">Join the <span className="italic">Velour Family</span></h2>
          <p className="text-velour-black/70 max-w-xl">
            Are you a passionate beauty professional looking for an elite environment to grow your career? We're always looking for exceptional talent.
          </p>
        </div>
        <Link 
          to="/contact"
          className="bg-velour-black text-velour-gold px-12 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-velour-cream hover:text-velour-black transition-all shadow-2xl shrink-0"
        >
          Apply Now
        </Link>
      </div>
    </section>
  );
}
