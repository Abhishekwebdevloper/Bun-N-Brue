import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { business } from '../data/business';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

// Global cart state (simple implementation for this example)
export const cartState = {
  items: [] as any[],
  listeners: [] as any[],
  addItem: (item: any) => {
    const existing = cartState.items.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cartState.items.push({ ...item, quantity: 1 });
    }
    cartState.notify();
  },
  updateQuantity: (id: string, delta: number) => {
    const item = cartState.items.find(i => i.id === id);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        cartState.items = cartState.items.filter(i => i.id !== id);
      }
      cartState.notify();
    }
  },
  removeItem: (id: string) => {
    cartState.items = cartState.items.filter(i => i.id !== id);
    cartState.notify();
  },
  subscribe: (listener: any) => {
    cartState.listeners.push(listener);
    return () => {
      cartState.listeners = cartState.listeners.filter(l => l !== listener);
    };
  },
  notify: () => {
    cartState.listeners.forEach(l => l(cartState.items));
  }
};

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const [items, setItems] = useState(cartState.items);

  // Sync with global cart
  useState(() => {
    const unsubscribe = cartState.subscribe(setItems);
    return unsubscribe;
  });

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleOrderWhatsApp = () => {
    if (items.length === 0) return;
    
    let message = `Hi ${business.businessName},\n\nI would like to order:\n\n`;
    items.forEach(item => {
      message += `${item.quantity} × ${item.name} (₹${item.price})\n`;
    });
    message += `\nTotal: ₹${total}`;
    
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
            className="fixed inset-0 bg-brand-espresso/50 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-cream shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-brand-brown/10">
              <h2 className="text-2xl font-display uppercase tracking-widest flex items-center gap-3">
                <ShoppingBag className="text-brand-orange" />
                Your Order
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-brand-brown/10 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-brand-espresso/60 opacity-80">
                  <ShoppingBag size={64} className="mb-4 text-brand-espresso/40" />
                  <p className="text-lg font-semibold uppercase tracking-wider mb-2">Your cart is empty</p>
                  <p className="font-serif mb-8">Pick your craving from the menu.</p>
                  
                  <div className="flex gap-4 w-full px-8">
                    <a
                      href={business.zomatoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#E23744] text-white py-3 rounded-xl font-display uppercase tracking-widest text-center hover:bg-[#c92f3b] transition-colors shadow-sm"
                    >
                      Zomato
                    </a>
                    <a
                      href={business.swiggyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#FC8019] text-white py-3 rounded-xl font-display uppercase tracking-widest text-center hover:bg-[#e06d11] transition-colors shadow-sm"
                    >
                      Swiggy
                    </a>
                  </div>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-white p-4 rounded-xl shadow-sm">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-grow">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-brand-orange font-bold">₹{item.price}</p>
                      
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-3 bg-brand-cream rounded-full px-2 py-1">
                          <button onClick={() => cartState.updateQuantity(item.id, -1)} className="p-1 hover:text-brand-orange">
                            <Minus size={16} />
                          </button>
                          <span className="font-semibold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => cartState.updateQuantity(item.id, 1)} className="p-1 hover:text-brand-orange">
                            <Plus size={16} />
                          </button>
                        </div>
                        <button onClick={() => cartState.removeItem(item.id)} className="text-red-500 hover:text-red-700 p-1">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-white border-t border-brand-brown/10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-semibold uppercase tracking-wider">Subtotal</span>
                <span className="text-2xl font-display tracking-wide">₹{total}</span>
              </div>
              <button
                onClick={handleOrderWhatsApp}
                disabled={items.length === 0}
                className="w-full bg-brand-espresso text-brand-cream py-4 rounded-xl font-display uppercase tracking-widest text-lg hover:bg-brand-orange transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
              >
                Order on WhatsApp
              </button>
              
              <div className="flex gap-4 w-full">
                <a
                  href={business.zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#E23744] text-white py-3 rounded-xl font-display uppercase tracking-widest text-center hover:bg-[#c92f3b] transition-colors shadow-sm text-sm"
                >
                  Zomato
                </a>
                <a
                  href={business.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#FC8019] text-white py-3 rounded-xl font-display uppercase tracking-widest text-center hover:bg-[#e06d11] transition-colors shadow-sm text-sm"
                >
                  Swiggy
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
