import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Phone, MapPin, CalendarDays } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { business } from '../data/business';
import clsx from 'clsx';

interface NavProps {
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export default function Navigation({ onOpenCart, onOpenReservation }: NavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-6 py-4 md:px-12 md:py-6',
          isScrolled ? 'bg-brand-cream/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-3xl md:text-4xl font-display uppercase tracking-wider relative z-50">
            Bun <span className="text-brand-orange">N</span> Brew
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  'text-sm font-semibold uppercase tracking-widest hover:text-brand-orange transition-colors',
                  location.pathname === link.path ? 'text-brand-orange' : 'text-brand-espresso'
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href={`tel:${business.phone}`} className="flex items-center gap-2 text-sm font-semibold hover:text-brand-orange transition-colors">
              <Phone size={18} />
              Call
            </a>
            <button onClick={onOpenReservation} className="flex items-center gap-2 text-sm font-semibold hover:text-brand-orange transition-colors">
              <CalendarDays size={18} />
              Reserve
            </button>
            <button onClick={onOpenCart} className="flex items-center gap-2 text-brand-orange bg-brand-espresso px-5 py-2.5 rounded-full hover:bg-black transition-colors font-semibold text-sm">
              <ShoppingBag size={18} />
              Order
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 lg:hidden relative z-50">
            <button onClick={onOpenCart} className="p-2 text-brand-espresso hover:text-brand-orange">
              <ShoppingBag size={24} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-espresso focus:outline-none"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-brand-cream flex flex-col pt-32 px-8 pb-8 h-screen w-full"
          >
            <nav className="flex flex-col space-y-6 flex-grow">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-4xl font-display uppercase tracking-wide text-brand-espresso hover:text-brand-orange"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-4 pb-12">
              <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-lg font-semibold border-b border-brand-brown/20 pb-4">
                <Phone size={24} className="text-brand-orange" />
                {business.phone}
              </a>
              <button onClick={() => { setMobileMenuOpen(false); onOpenReservation(); }} className="flex items-center gap-3 text-lg font-semibold border-b border-brand-brown/20 pb-4">
                <CalendarDays size={24} className="text-brand-orange" />
                Reserve a Table
              </button>
              <a href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg font-semibold pb-4">
                <MapPin size={24} className="text-brand-orange" />
                Find Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
