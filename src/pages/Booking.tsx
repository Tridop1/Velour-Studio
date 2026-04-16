import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Calendar as CalendarIcon, Clock, User, Scissors, ArrowRight, ArrowLeft, Calendar, Share2, Trash2 } from 'lucide-react';
import { SERVICES, TEAM } from '../constants';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const STEPS = ['Service', 'Stylist', 'Time', 'Confirm'];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedStylist, setSelectedStylist] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = SERVICES.filter(s => selectedServices.includes(s.id));
  const stylist = TEAM.find(t => t.id === selectedStylist);
  const totalPrice = services.reduce((acc, s) => acc + Number(s.price), 0);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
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

  return (
    <div className="pt-24 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif text-velour-cream mb-4">Book Your <span className="italic">Experience</span></h1>
          <p className="text-velour-cream/60 italic font-serif">Secure your moment of luxury in just a few steps.</p>
        </div>

        {/* PROGRESS BAR */}
        <div className="flex justify-between items-center mb-12 md:mb-20 relative px-2 md:px-4">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-velour-gold/10 -translate-y-1/2 z-0" />
          {STEPS.map((s, i) => (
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

        {/* STEPS CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 bg-velour-black/40 border border-velour-gold/10 rounded-3xl p-6 md:p-12 shadow-2xl">
            <AnimatePresence mode="wait">
              {step === 1 && (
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
              )}

            {step === 2 && (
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
            )}

            {step === 3 && (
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
            )}

            {step === 4 && (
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
            )}
          </AnimatePresence>

          {/* NAVIGATION BUTTONS */}
          <div className="flex justify-between mt-12 pt-12 border-t border-velour-gold/10">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className={cn(
                "flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all",
                step === 1 ? "opacity-0 pointer-events-none" : "text-velour-cream/60 hover:text-velour-gold"
              )}
            >
              <ArrowLeft size={16} /> Back
            </button>
            
            {step < 4 ? (
              <button
                onClick={handleNext}
                disabled={(step === 1 && selectedServices.length === 0) || (step === 2 && !selectedStylist) || (step === 3 && (!selectedDate || !selectedTime))}
                className="bg-velour-gold text-velour-black px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2"
              >
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button
                form="booking-form"
                type="submit"
                className="bg-velour-gold text-velour-black px-12 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-velour-blush transition-all"
              >
                Confirm Booking
              </button>
            )}
          </div>
        </div>

        {/* FEATURE 2: LIVE SUMMARY CARD */}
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
      </div>
      </div>
    </div>
  );
}
