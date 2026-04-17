import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { TEAM } from '../../constants';
import { cn } from '../../lib/utils';

interface StylistStepProps {
  selectedStylist: string | null;
  setSelectedStylist: (id: string) => void;
}

export default function StylistStep({ selectedStylist, setSelectedStylist }: StylistStepProps) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <button
          onClick={() => setSelectedStylist('none')}
          className={cn(
            "p-8 rounded-2xl border transition-all text-center flex flex-col items-center justify-center gap-4",
            selectedStylist === 'none' ? "bg-velour-gold/10 border-velour-gold" : "border-velour-gold/10 hover:border-velour-gold/40"
          )}
        >
          <div className="w-20 h-20 rounded-full bg-velour-gold/10 flex items-center justify-center text-velour-gold">
            <User size={40} />
          </div>
          <div>
            <h3 className="text-velour-cream font-serif text-xl">No Preference</h3>
            <p className="text-velour-cream/40 text-xs mt-1">Assign me to any available artist</p>
          </div>
        </button>
        {TEAM.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedStylist(t.id)}
            className={cn(
              "p-8 rounded-2xl border transition-all text-center flex flex-col items-center gap-4",
              selectedStylist === t.id ? "bg-velour-gold/10 border-velour-gold" : "border-velour-gold/10 hover:border-velour-gold/40"
            )}
          >
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-velour-gold/20">
              <img src={t.image} alt={t.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h3 className="text-velour-cream font-serif text-xl">{t.name}</h3>
              <p className="text-velour-gold font-mono text-[10px] uppercase tracking-widest mt-1">{t.role}</p>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
