import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarDays, Phone, MessageCircle } from 'lucide-react';
import { business } from '../data/business';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const handleWhatsApp = () => {
    const message = `Hi ${business.businessName},\n\nI would like to reserve a table.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${business.phone.replace(/[^0-9]/g, '')}?text=${encodedMessage}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-espresso/50 backdrop-blur-sm z-50 p-4 overflow-y-auto"
          >
            <div className="min-h-full flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-brand-cream w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden relative"
              >
                <div className="p-8 pb-6 bg-brand-espresso text-brand-cream relative">
                  <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                  <h2 className="text-3xl font-display uppercase tracking-widest flex items-center gap-3">
                    <CalendarDays className="text-brand-orange" />
                    Reserve a Table
                  </h2>
                  <p className="mt-2 font-serif text-brand-cream/80 text-lg">Join us for good food and good vibes.</p>
                </div>

                <div className="p-8 text-center">
                  <p className="font-serif text-lg text-brand-espresso/80 mb-8">
                    To reserve a table, please call us directly or send us a message on WhatsApp. We look forward to hosting you!
                  </p>
                  
                  <div className="flex flex-col gap-4">
                    <a
                      href={`tel:${business.phone}`}
                      className="w-full flex items-center justify-center gap-3 bg-brand-espresso text-brand-cream py-4 rounded-xl font-display uppercase tracking-widest text-lg hover:bg-brand-orange transition-colors"
                    >
                      <Phone size={24} />
                      {business.phone}
                    </a>
                    
                    <button
                      onClick={handleWhatsApp}
                      className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-xl font-display uppercase tracking-widest text-lg hover:bg-[#1fa952] transition-colors"
                    >
                      <MessageCircle size={24} />
                      WhatsApp Us
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
