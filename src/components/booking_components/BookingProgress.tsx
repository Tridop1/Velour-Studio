import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BookingProgressProps {
  step: number;
  steps: string[];
}

export default function BookingProgress({ step, steps }: BookingProgressProps) {
  return (
    <div className="flex justify-between items-center mb-12 md:mb-20 relative px-2 md:px-4">
      <div className="absolute top-1/2 left-0 right-0 h-px bg-velour-gold/10 -translate-y-1/2 z-0" />
      {steps.map((s, i) => (
        <div key={s} className="relative z-10 flex flex-col items-center gap-2 md:gap-3">
          <div className={cn(
            "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 text-xs md:text-base",
            step > i + 1 ? "bg-velour-gold border-velour-gold text-velour-black" : 
            step === i + 1 ? "bg-velour-black border-velour-gold text-velour-gold shadow-[0_0_15px_rgba(201,169,110,0.3)]" : 
            "bg-velour-black border-velour-gold/10 text-velour-cream/20"
          )}>
            {step > i + 1 ? <Check size={14} /> : <span>{i + 1}</span>}
          </div>
          <span className={cn(
            "text-[8px] md:text-[10px] font-mono uppercase tracking-widest",
            step >= i + 1 ? "text-velour-gold" : "text-velour-cream/20"
          )}>{s}</span>
        </div>
      ))}
    </div>
  );
}
