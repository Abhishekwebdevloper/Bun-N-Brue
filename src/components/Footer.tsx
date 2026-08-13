import { Link } from 'react-router-dom';
import { business } from '../data/business';
import { ArrowUpRight, Instagram, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-espresso text-brand-cream pt-24 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
        <div className="lg:col-span-1">
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-6">
            Bun <span className="text-brand-orange">N</span><br/>Brew
          </h2>
          <p className="font-serif text-brand-cream/80 max-w-sm text-lg">
            Good food, fresh brews and good vibes, right by Akurdi.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-display uppercase tracking-widest text-brand-orange mb-6">Explore</h3>
          <ul className="space-y-4">
            {['Home', 'Menu', 'About', 'Gallery', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-lg font-semibold hover:text-brand-orange transition-colors inline-block">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-display uppercase tracking-widest text-brand-orange mb-6">Connect</h3>
          <ul className="space-y-4">
            <li>
              <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-lg font-semibold hover:text-brand-orange transition-colors">
                <Phone size={20} />
                Call Us
              </a>
            </li>
            <li>
              <a href={business.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg font-semibold hover:text-brand-orange transition-colors">
                <ArrowUpRight size={20} />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg font-semibold hover:text-brand-orange transition-colors">
                <Instagram size={20} />
                Instagram
              </a>
            </li>
            <li>
              <a href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg font-semibold hover:text-brand-orange transition-colors">
                <MapPin size={20} />
                Location
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-display uppercase tracking-widest text-brand-orange mb-6">Visit Us</h3>
          <p className="text-lg font-semibold leading-relaxed mb-4">
            {business.address}
          </p>
          <p className="text-brand-cream/80 font-serif italic">
            Hours: {business.openingHours}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-brand-cream/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-semibold text-brand-cream/60">
        <p>&copy; {new Date().getFullYear()} Bun N Brew. All rights reserved.</p>
        <p>Akurdi &bull; Pimpri-Chinchwad</p>
      </div>

      {/* Decorative large background text */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[15vw] font-display uppercase tracking-tighter text-brand-cream/5 whitespace-nowrap pointer-events-none select-none">
        BUN N BREW
      </div>
    </footer>
  );
}
