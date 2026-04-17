import { Scissors } from 'lucide-react';

interface BookingSummaryProps {
  services: any[];
  stylist: any;
  selectedDate: string | null;
  selectedTime: string | null;
  totalPrice: number;
}

export default function BookingSummary({ services, stylist, selectedDate, selectedTime, totalPrice }: BookingSummaryProps) {
  return (
    <aside className="lg:col-span-1">
      <div className="sticky top-32 bg-velour-black/60 border border-velour-gold/20 p-8 rounded-3xl backdrop-blur-xl">
        <h3 className="text-velour-gold font-serif text-2xl mb-8 flex items-center gap-3">
          <Scissors size={20} /> Your Visit
        </h3>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">Selected Services</span>
            {services.length > 0 ? (
              <div className="flex flex-col gap-2">
                {services.map(s => (
                  <div key={s.id} className="flex justify-between items-center bg-velour-gold/5 p-3 rounded-xl border border-velour-gold/10">
                    <span className="text-velour-cream text-xs font-medium">{s.name}</span>
                    <span className="text-velour-gold font-mono text-[10px]">${s.price}</span>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-velour-cream/20 text-xs italic">No services selected</span>
            )}
          </div>

          {stylist && (
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">With Stylist</span>
              <span className="text-velour-cream font-medium">{stylist.name}</span>
            </div>
          )}

          {selectedDate && selectedTime && (
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">Appointment</span>
              <span className="text-velour-cream font-medium">{selectedDate} @ {selectedTime}</span>
            </div>
          )}

          <div className="pt-6 border-t border-velour-gold/20 flex justify-between items-center">
            <span className="text-velour-gold font-serif text-xl">Total</span>
            <span className="text-velour-gold font-serif text-2xl">${totalPrice}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
