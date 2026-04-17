import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { SERVICES } from '../../constants';
import { cn } from '../../lib/utils';

interface ServiceStepProps {
  selectedServices: string[];
  toggleService: (id: string) => void;
}

export default function ServiceStep({ selectedServices, toggleService }: ServiceStepProps) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            onClick={() => toggleService(s.id)}
            className={cn(
              "flex items-center gap-6 p-6 rounded-2xl border transition-all text-left group",
              selectedServices.includes(s.id) 
                ? "bg-velour-gold/10 border-velour-gold" 
                : "border-velour-gold/10 hover:border-velour-gold/40"
            )}
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
              <img src={s.image} alt={s.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-grow">
              <h3 className="text-velour-cream font-serif text-lg">{s.name}</h3>
              <div className="flex gap-4 mt-1">
                <span className="text-[10px] font-mono text-velour-gold uppercase tracking-widest">${s.price}</span>
                <span className="text-[10px] font-mono text-velour-cream/40 uppercase tracking-widest">{s.duration}</span>
              </div>
            </div>
            <div className={cn(
              "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
              selectedServices.includes(s.id) ? "border-velour-gold bg-velour-gold text-velour-black" : "border-velour-gold/20"
            )}>
              {selectedServices.includes(s.id) && <Check size={14} />}
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
