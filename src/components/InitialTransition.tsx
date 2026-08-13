import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function InitialTransition() {
  const [isPresent, setIsPresent] = useState(true);

  useEffect(() => {
    // Prevent scrolling while the transition is active
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      setIsPresent(false);
      document.body.style.overflow = '';
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {isPresent && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="fixed inset-0 z-[100] bg-brand-cream flex flex-col items-center justify-center pointer-events-auto"
        >
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
              className="text-5xl md:text-8xl font-display uppercase tracking-widest text-brand-espresso flex items-center gap-4 md:gap-6"
            >
              <span>Bun</span>
              <span className="text-brand-orange">N</span>
              <span>Brew</span>
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
