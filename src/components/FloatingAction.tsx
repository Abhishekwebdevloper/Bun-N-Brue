import { Phone, MessageCircle, MapPin, ShoppingBag, CalendarDays } from 'lucide-react';
import { business } from '../data/business';

interface FloatingActionProps {
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export default function FloatingAction({ onOpenCart, onOpenReservation }: FloatingActionProps) {
  return (
    <>
      {/* Mobile Fixed Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-cream border-t border-brand-brown/20 flex justify-around items-center p-3 z-40 pb-safe">
        <a href={`tel:${business.phone}`} className="flex flex-col items-center gap-1 text-brand-espresso hover:text-brand-orange text-xs font-semibold">
          <Phone size={20} />
          <span>Call</span>
        </a>
        <a href={business.whatsapp} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 text-brand-espresso hover:text-brand-orange text-xs font-semibold">
          <MessageCircle size={20} />
          <span>WhatsApp</span>
        </a>
        <button onClick={onOpenCart} className="flex flex-col items-center gap-1 text-brand-orange text-xs font-semibold">
          <ShoppingBag size={20} />
          <span>Order</span>
        </button>
        <button onClick={onOpenReservation} className="flex flex-col items-center gap-1 text-brand-espresso hover:text-brand-orange text-xs font-semibold">
          <CalendarDays size={20} />
          <span>Reserve</span>
        </button>
      </div>

      {/* Desktop Floating Actions (Right side) */}
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-4 z-40">
        <a href={`tel:${business.phone}`} className="w-12 h-12 bg-brand-cream border border-brand-brown/20 rounded-full flex items-center justify-center text-brand-espresso hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all shadow-sm group relative">
          <Phone size={20} />
          <span className="absolute right-14 bg-brand-espresso text-brand-cream text-xs font-semibold py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Call Us</span>
        </a>
        <a href={business.whatsapp} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-brand-cream border border-brand-brown/20 rounded-full flex items-center justify-center text-brand-espresso hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all shadow-sm group relative">
          <MessageCircle size={20} />
          <span className="absolute right-14 bg-brand-espresso text-brand-cream text-xs font-semibold py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">WhatsApp</span>
        </a>
        <a href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-brand-cream border border-brand-brown/20 rounded-full flex items-center justify-center text-brand-espresso hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all shadow-sm group relative">
          <MapPin size={20} />
          <span className="absolute right-14 bg-brand-espresso text-brand-cream text-xs font-semibold py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Location</span>
        </a>
      </div>
    </>
  );
}
