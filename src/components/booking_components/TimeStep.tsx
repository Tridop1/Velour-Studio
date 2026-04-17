import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TimeStepProps {
  selectedDate: string | null;
  setSelectedDate: (date: string) => void;
  selectedTime: string | null;
  setSelectedTime: (time: string) => void;
}

export default function TimeStep({ selectedDate, setSelectedDate, selectedTime, setSelectedTime }: TimeStepProps) {
  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12"
    >
      {/* Mock Calendar */}
      <div>
        <h3 className="text-velour-gold font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
          <CalendarIcon size={14} /> Select Date
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
            <div key={d} className="text-center text-[10px] font-mono text-velour-cream/30 py-2">{d}</div>
          ))}
          {[...Array(31)].map((_, i) => {
            const day = i + 1;
            const date = `April ${day}, 2026`;
            const isBooked = i % 5 === 0;
            
            // Disable past dates (Current date is April 15, 2026)
            const today = new Date();
            const isPast = today.getFullYear() > 2026 || 
                         (today.getFullYear() === 2026 && today.getMonth() > 3) || 
                         (today.getFullYear() === 2026 && today.getMonth() === 3 && day < today.getDate());

            return (
              <button
                key={i}
                disabled={isBooked || isPast}
                onClick={() => setSelectedDate(date)}
                className={cn(
                  "aspect-square rounded-xl flex items-center justify-center text-sm transition-all",
                  (isBooked || isPast) ? "text-velour-cream/10 cursor-not-allowed" : 
                  selectedDate === date ? "bg-velour-gold text-velour-black font-bold" : 
                  "text-velour-cream/60 hover:bg-velour-gold/10 hover:text-velour-gold"
                )}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      <div>
        <h3 className="text-velour-gold font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
          <Clock size={14} /> Available Times
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {['09:00 AM', '10:30 AM', '12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'].map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={cn(
                "py-4 rounded-xl border text-xs font-mono transition-all",
                selectedTime === time ? "bg-velour-gold border-velour-gold text-velour-black font-bold" : "border-velour-gold/10 text-velour-cream/60 hover:border-velour-gold/40"
              )}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
