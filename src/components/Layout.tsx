import { useState } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import ReservationModal from './ReservationModal';
import FloatingAction from './FloatingAction';
import InitialTransition from './InitialTransition';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <>
      <InitialTransition />
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-brand-cream text-brand-espresso">
      <Navigation onOpenCart={() => setIsCartOpen(true)} onOpenReservation={() => setIsReservationOpen(true)} />
      <main className="flex-grow flex flex-col pt-24">{children}</main>
      <Footer />
      <FloatingAction onOpenCart={() => setIsCartOpen(true)} onOpenReservation={() => setIsReservationOpen(true)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ReservationModal isOpen={isReservationOpen} onClose={() => setIsReservationOpen(false)} />
    </div>
    </>
  );
}
