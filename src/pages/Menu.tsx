import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menu, getCategories } from '../data/menu';
import { cartState } from '../components/CartDrawer';
import clsx from 'clsx';

export default function Menu() {
  const categories = ['ALL', ...getCategories()];
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'ALL') return menu;
    return menu.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-brand-cream min-h-screen pb-24">
      {/* Menu Hero */}
      <section className="pt-12 pb-16 px-6 md:px-12 text-center">
        <h1 className="text-6xl md:text-9xl font-display uppercase tracking-wider text-brand-espresso mb-4">
          The Menu
        </h1>
        <p className="font-serif text-xl md:text-2xl text-brand-espresso/70 italic">
          Pick your craving.
        </p>
      </section>

      {/* Category Navigation */}
      <section className="px-6 md:px-12 mb-16 sticky top-20 md:top-24 z-30 bg-brand-cream/95 backdrop-blur-md py-4">
        <div className="max-w-7xl mx-auto flex overflow-x-auto hide-scrollbar gap-4 md:gap-8 justify-start md:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={clsx(
                'whitespace-nowrap px-6 py-2 rounded-full font-display uppercase tracking-widest text-lg transition-all',
                activeCategory === category 
                  ? 'bg-brand-espresso text-brand-cream' 
                  : 'bg-transparent text-brand-espresso/60 hover:text-brand-espresso'
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-6 md:px-12">
        <motion.div 
          layout
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative bg-brand-cream">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                  {item.vegetarian && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-white rounded flex items-center justify-center p-1 shadow-sm">
                      <div className="w-full h-full border-2 border-green-600 rounded-sm flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-600 rounded-full" />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="font-display text-3xl uppercase tracking-wide text-brand-espresso">{item.name}</h3>
                </div>
                
                <p className="font-serif text-brand-espresso/70 mb-8 flex-grow text-lg">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-display text-2xl tracking-wider text-brand-orange">
                    {item.price ? `₹${item.price}` : 'Check current price'}
                  </span>
                  <button 
                    onClick={() => cartState.addItem(item)}
                    className="bg-brand-espresso text-brand-cream px-6 py-3 rounded-full font-semibold uppercase tracking-wider hover:bg-brand-orange transition-colors"
                  >
                    Add
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
