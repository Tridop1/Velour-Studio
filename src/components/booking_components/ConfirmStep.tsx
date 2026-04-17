import { motion } from 'motion/react';

interface ConfirmStepProps {
  handleSubmit: (e: React.FormEvent) => void;
}

export default function ConfirmStep({ handleSubmit }: ConfirmStepProps) {
  return (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="grid grid-cols-1 gap-12"
    >
      <div>
        <form id="booking-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Full Name</label>
            <input required type="text" className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Email Address</label>
            <input required type="email" className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Phone Number</label>
            <input required type="tel" className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors" />
          </div>
          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-[10px] font-mono uppercase tracking-widest text-velour-gold">Special Notes (Optional)</label>
            <textarea rows={4} className="bg-transparent border border-velour-gold/20 rounded-xl px-6 py-4 text-velour-cream focus:outline-none focus:border-velour-gold transition-colors resize-none" />
          </div>
        </form>
      </div>
    </motion.div>
  );
}
