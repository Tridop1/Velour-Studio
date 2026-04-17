import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SuccessScreenProps {
  services: any[];
  stylist: any;
  selectedDate: string | null;
  selectedTime: string | null;
}

export default function SuccessScreen({ services, stylist, selectedDate, selectedTime }: SuccessScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-xl w-full bg-velour-black border border-velour-gold/20 p-12 rounded-3xl text-center shadow-2xl"
      >
        <div className="w-20 h-20 bg-velour-gold rounded-full flex items-center justify-center mx-auto mb-8">
          <Check size={40} className="text-velour-black" />
        </div>
        <h1 className="text-4xl font-serif text-velour-cream mb-4">Booking Confirmed</h1>
        <p className="text-velour-cream/60 mb-10">
          Thank you for choosing Velour Studio. We've sent a confirmation email to your inbox with all the details.
        </p>
        
        <div className="bg-velour-gold/5 border border-velour-gold/10 p-6 rounded-2xl mb-10 text-left">
          <div className="flex justify-between mb-4">
            <span className="text-velour-cream/40 text-xs uppercase tracking-widest">Services</span>
            <div className="text-right">
              {services.map(s => (
                <div key={s.id} className="text-velour-gold font-medium">{s.name}</div>
              ))}
            </div>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-velour-cream/40 text-xs uppercase tracking-widest">Stylist</span>
            <span className="text-velour-gold font-medium">{stylist?.name || 'Any Available Artist'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-velour-cream/40 text-xs uppercase tracking-widest">Date & Time</span>
            <span className="text-velour-gold font-medium">{selectedDate} at {selectedTime}</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button className="bg-velour-gold text-velour-black py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all">
            Add to Calendar
          </button>
          <Link to="/" className="text-velour-cream/60 hover:text-velour-gold transition-colors text-xs uppercase tracking-widest">
            Return to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
