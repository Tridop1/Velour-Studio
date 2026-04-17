import { Link } from 'react-router-dom';

export default function Packages() {
  return (
    <section className="py-32 bg-velour-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Curated Experiences</span>
            <h2 className="text-4xl md:text-6xl font-serif text-velour-cream">Luxury <span className="italic">Packages</span></h2>
          </div>
          <p className="text-velour-cream/60 max-w-sm text-sm italic">
            Indulge in our bundled experiences for the ultimate transformation and value.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: 'The Glow Up', price: '350', oldPrice: '420', items: ['Full Balayage', 'Signature Cut', 'Hydrating Treatment', 'Blowout'] },
            { name: 'Bridal Bliss', price: '550', oldPrice: '680', items: ['Bridal Trial', 'Wedding Day Hair', 'Wedding Day Makeup', 'Champagne Service'] },
            { name: 'VIP Monthly', price: '200', oldPrice: '280', items: ['2 Blowouts', '1 Express Facial', '1 Gel Manicure', '10% Off Products'] }
          ].map((pkg, i) => (
            <div key={i} className="bg-velour-black border border-velour-gold/20 p-10 rounded-3xl flex flex-col hover:border-velour-gold transition-all group">
              <h3 className="text-3xl font-serif text-velour-cream mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-serif text-velour-gold">${pkg.price}</span>
                <span className="text-velour-cream/30 line-through text-sm">${pkg.oldPrice}</span>
              </div>
              <ul className="flex flex-col gap-4 mb-12 flex-grow">
                {pkg.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-velour-cream/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-velour-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/booking" className="w-full bg-velour-cream text-velour-black py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-gold transition-all text-center">
                Book Package
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
