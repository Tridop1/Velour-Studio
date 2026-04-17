import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { SERVICES, TEAM } from '../constants';
import { cn } from '../lib/utils';
import BookingHeader from '../components/booking_components/BookingHeader';
import BookingProgress from '../components/booking_components/BookingProgress';
import ServiceStep from '../components/booking_components/ServiceStep';
import StylistStep from '../components/booking_components/StylistStep';
import TimeStep from '../components/booking_components/TimeStep';
import ConfirmStep from '../components/booking_components/ConfirmStep';
import BookingSummary from '../components/booking_components/BookingSummary';
import SuccessScreen from '../components/booking_components/SuccessScreen';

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
    return <SuccessScreen services={services} stylist={stylist} selectedDate={selectedDate} selectedTime={selectedTime} />;
  }

  return (
    <div className="pt-24 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        <BookingHeader />
        <BookingProgress step={step} steps={STEPS} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 bg-velour-black/40 border border-velour-gold/10 rounded-3xl p-6 md:p-12 shadow-2xl">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <ServiceStep selectedServices={selectedServices} toggleService={toggleService} />
              )}
              {step === 2 && (
                <StylistStep selectedStylist={selectedStylist} setSelectedStylist={setSelectedStylist} />
              )}
              {step === 3 && (
                <TimeStep 
                  selectedDate={selectedDate} 
                  setSelectedDate={setSelectedDate} 
                  selectedTime={selectedTime} 
                  setSelectedTime={setSelectedTime} 
                />
              )}
              {step === 4 && (
                <ConfirmStep handleSubmit={handleSubmit} />
              )}
            </AnimatePresence>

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

          <BookingSummary 
            services={services} 
            stylist={stylist} 
            selectedDate={selectedDate} 
            selectedTime={selectedTime} 
            totalPrice={totalPrice} 
          />
        </div>
      </div>
    </div>
  );
}
