import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  { q: "Do I need to book in advance?", a: "We highly recommend booking at least 1-2 weeks in advance for weekends and evenings. However, we do occasionally have last-minute openings." },
  { q: "What if I'm late for my appointment?", a: "We offer a 15-minute grace period. If you are later than 15 minutes, we may need to shorten your service or reschedule to ensure our next client isn't delayed." },
  { q: "Do you offer services for children?", a: "We specialize in adult grooming and high-fashion styling. We welcome children aged 12 and up for standard services." },
  { q: "What is your cancellation policy?", a: "We require 24 hours notice for cancellations. Cancellations with less than 24 hours notice may be subject to a 50% service fee." },
  { q: "Do you offer bridal consultations?", a: "Yes, all bridal packages include a comprehensive consultation and trial session to ensure your look is perfect." },
  { q: "Can I bring a guest to my appointment?", a: "To maintain our serene atmosphere and ensure safety, we ask that you do not bring guests or children who are not receiving services." },
  { q: "What products do you use?", a: "We exclusively use premium, professional-grade products including Oribe, Kérastase, and our own signature Velour line." },
  { q: "Is there parking available?", a: "Yes, we offer complimentary valet parking for all clients at our main entrance." }
];

export default function ServicesFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-32 bg-velour-black/50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif text-velour-cream mb-6">Common <span className="italic">Questions</span></h2>
          <p className="text-velour-cream/60 text-sm">Everything you need to know before your visit.</p>
        </div>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-velour-gold/10 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-velour-gold/5 transition-colors"
              >
                <span className="text-velour-cream font-medium">{faq.q}</span>
                {openFaq === i ? <ChevronUp className="text-velour-gold" /> : <ChevronDown className="text-velour-gold" />}
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-velour-cream/60 text-sm leading-relaxed border-t border-velour-gold/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
