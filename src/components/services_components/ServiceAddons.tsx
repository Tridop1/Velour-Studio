export default function ServiceAddons() {
  return (
    <section className="pb-24 px-6 md:px-12 bg-velour-black">
      <div className="max-w-7xl mx-auto">
        <div className="mt-12">
          <div className="text-center mb-16">
            <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Enhance Your Experience</span>
            <h2 className="text-3xl md:text-5xl font-serif text-velour-cream">Service <span className="italic">Add-ons</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Scalp Massage', price: '25', duration: '15m' },
              { name: 'Deep Conditioning', price: '45', duration: '20m' },
              { name: 'Keratin Express', price: '85', duration: '45m' },
              { name: 'Paraffin Wax', price: '20', duration: '10m' }
            ].map((addon, i) => (
              <div key={i} className="bg-velour-gold/5 border border-velour-gold/10 p-6 rounded-2xl flex justify-between items-center group hover:bg-velour-gold/10 transition-all">
                <div>
                  <h4 className="text-velour-cream font-medium mb-1">{addon.name}</h4>
                  <span className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">{addon.duration}</span>
                </div>
                <div className="text-velour-gold font-serif text-lg">${addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
