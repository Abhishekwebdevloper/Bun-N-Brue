import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, CalendarDays, Mail } from 'lucide-react';
import { business } from '../data/business';

export default function Contact() {
  return (
    <div className="bg-brand-cream pb-24">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 md:px-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-9xl font-display uppercase tracking-wider text-brand-espresso mb-4"
        >
          Come <br/><span className="text-brand-orange">Hang Out.</span>
        </motion.h1>
      </section>

      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-sm"
            >
              <h2 className="text-3xl font-display uppercase tracking-wider mb-8">Drop By</h2>
              <div className="space-y-6 font-semibold text-lg text-brand-espresso">
                <div className="flex gap-4 items-start">
                  <MapPin className="text-brand-orange mt-1 flex-shrink-0" />
                  <p>{business.address}</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-6 h-6 flex items-center justify-center text-brand-orange mt-1">🕒</div>
                  <p>Open Daily<br/>{business.openingHours}</p>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-brand-brown/10 space-y-6 font-semibold text-lg">
                <div className="flex gap-4 items-center">
                  <Phone className="text-brand-orange flex-shrink-0" />
                  <p>{business.phone}</p>
                </div>
                <div className="flex gap-4 items-center">
                  <Mail className="text-brand-orange flex-shrink-0" />
                  <p>{business.email}</p>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <a href={`tel:${business.phone}`} className="flex flex-col items-center justify-center gap-3 bg-brand-espresso text-brand-cream p-8 rounded-3xl hover:bg-brand-orange transition-colors group">
                <Phone size={32} className="group-hover:scale-110 transition-transform" />
                <span className="font-display uppercase tracking-widest text-lg">Call Now</span>
              </a>
              <a href={business.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 bg-[#25D366] text-white p-8 rounded-3xl hover:bg-[#1fa952] transition-colors group">
                <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />
                <span className="font-display uppercase tracking-widest text-lg">WhatsApp</span>
              </a>
              <a href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 bg-white text-brand-espresso p-8 rounded-3xl hover:bg-brand-orange hover:text-white transition-colors border border-brand-brown/10 group">
                <MapPin size={32} className="group-hover:scale-110 transition-transform" />
                <span className="font-display uppercase tracking-widest text-lg text-center">Get Directions</span>
              </a>
              <button 
                onClick={() => {
                  const nav = document.querySelector('header');
                  const reserveBtn = nav?.querySelectorAll('button')[0];
                  reserveBtn?.click();
                }}
                className="flex flex-col items-center justify-center gap-3 bg-white text-brand-espresso p-8 rounded-3xl hover:bg-brand-espresso hover:text-brand-cream transition-colors border border-brand-brown/10 group"
              >
                <CalendarDays size={32} className="group-hover:scale-110 transition-transform" />
                <span className="font-display uppercase tracking-widest text-lg text-center">Reserve Table</span>
              </button>
            </motion.div>
          </div>

          {/* Map Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="h-full min-h-[500px] bg-brand-brown/5 rounded-3xl overflow-hidden relative shadow-inner"
          >
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" 
              alt="Location Map" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-brand-espresso/10 flex items-center justify-center pointer-events-none">
              <div className="bg-white px-8 py-5 rounded-3xl shadow-2xl flex flex-col items-center gap-2">
                <MapPin className="text-brand-orange" size={32} />
                <span className="font-display text-2xl uppercase tracking-wider text-brand-espresso">Bun N Brew</span>
                <span className="font-semibold text-brand-espresso/60 text-sm">Akurdi</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
