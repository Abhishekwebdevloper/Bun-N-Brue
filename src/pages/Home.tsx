import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { business } from '../data/business';
import { menu } from '../data/menu';
import { cartState } from '../components/CartDrawer';
import { MapPin } from 'lucide-react';
import CoffeeCup3D from '../components/CoffeeCup3D';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  
  const signatureItems = menu.filter(item => item.popular).slice(0, 4);

  return (
    <div ref={containerRef} className="bg-brand-cream">
      {/* 8. HOME HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6">
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ y: heroY }}
        >
          {/* Using a premium burger/food composition */}
          <div className="absolute inset-0 bg-brand-cream" />
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            className="absolute -right-20 md:right-0 top-1/2 -translate-y-1/2 w-[120%] md:w-[60%] h-[120%] md:h-[80%] rounded-full opacity-90 blur-[2px] hidden md:block overflow-hidden"
          >
             <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2592&auto=format&fit=crop" alt="Premium Burger" className="w-full h-full object-cover object-center rounded-l-full shadow-2xl" />
          </motion.div>
        </motion.div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start pt-12 md:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange text-white rounded-full font-semibold text-xs tracking-widest uppercase mb-8"
            >
              <MapPin size={14} />
              Akurdi &bull; Pimpri-Chinchwad
            </motion.div>

            <motion.h1 
              className="text-7xl md:text-9xl font-display uppercase tracking-tighter leading-[0.9] text-brand-espresso mb-6"
            >
              <motion.span 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="block overflow-hidden"
              >
                Bun
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
                className="block text-brand-orange overflow-hidden"
              >
                N
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                className="block overflow-hidden"
              >
                Brew
              </motion.span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="font-serif text-xl md:text-2xl text-brand-espresso/80 max-w-md mb-10"
            >
              Good food, fresh brews and good vibes, right by Akurdi.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto relative z-20 pointer-events-auto"
            >
              <Link to="/menu" className="bg-brand-espresso text-brand-cream px-8 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-brand-orange transition-colors text-center shadow-lg pointer-events-auto">
                View Menu
              </Link>
              <button 
                onClick={() => document.getElementById('signature')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white border-2 border-brand-espresso text-brand-espresso px-8 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-brand-espresso hover:text-brand-cream transition-colors text-center pointer-events-auto"
              >
                Order Now
              </button>
            </motion.div>
          </div>
          
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ duration: 1, delay: 0.8 }}
             className="relative block md:hidden aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl mt-8 pointer-events-auto"
          >
             <Suspense fallback={<div className="w-full h-full bg-brand-brown/10 animate-pulse" />}>
               <CoffeeCup3D />
             </Suspense>
             <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-brand-espresso uppercase">
               Interact with me
             </div>
          </motion.div>
          
          {/* Desktop 3D Element floating over the hero image */}
          <motion.div
             initial={{ opacity: 0, x: 100 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 1, delay: 1 }}
             className="hidden md:block absolute right-10 bottom-10 w-[300px] h-[400px] pointer-events-none"
          >
            <Suspense fallback={null}>
              <CoffeeCup3D />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* 13. SIGNATURE FOOD SECTION */}
      <section id="signature" className="py-24 px-6 md:px-12 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider text-brand-espresso max-w-xl leading-[0.9]">
              What's your <span className="text-brand-orange">craving?</span>
            </h2>
            <Link to="/menu" className="font-semibold uppercase tracking-widest hover:text-brand-orange transition-colors whitespace-nowrap">
              See Full Menu &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {signatureItems.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 shadow-sm">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                </div>
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="font-display text-2xl uppercase tracking-wide">{item.name}</h3>
                  <span className="font-semibold text-brand-orange">₹{item.price}</span>
                </div>
                <p className="font-serif text-brand-espresso/70 mb-6 flex-grow">{item.description}</p>
                <button 
                  onClick={() => cartState.addItem(item)}
                  className="w-full py-3 border border-brand-espresso rounded-full font-semibold uppercase tracking-wider hover:bg-brand-espresso hover:text-white transition-colors"
                >
                  Order Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. EDITORIAL STORY SECTION */}
      <section className="py-24 px-6 md:px-12 bg-brand-espresso text-brand-cream overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
              alt="Cafe Vibes" 
              className="w-full h-full object-cover object-center" 
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-8xl font-display uppercase tracking-wider leading-[0.9] mb-8">
              Made for <br/><span className="text-brand-orange">Good Times.</span>
            </h2>
            <p className="font-serif text-xl md:text-2xl text-brand-cream/80 mb-12 max-w-lg leading-relaxed">
              From quick coffee breaks to catching up with friends, Bun N Brew is a place for food, conversations and good moments.
            </p>
            <Link to="/about" className="inline-block bg-brand-orange text-white px-8 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-white hover:text-brand-orange transition-colors">
              Discover Bun N Brew
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 30. LOCATION SECTION */}
      <section className="py-24 px-6 md:px-12 bg-brand-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider text-brand-espresso leading-[0.9] mb-12">
              Find your way <br/>to <span className="text-brand-orange">Bun N Brew.</span>
            </h2>
            
            <div className="space-y-8 font-semibold text-lg">
              <div className="flex gap-4 items-start">
                <MapPin className="text-brand-orange mt-1 flex-shrink-0" />
                <p className="max-w-xs">{business.address}</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 flex items-center justify-center text-brand-orange mt-1">🕒</div>
                <p>{business.openingHours}</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-6 h-6 flex items-center justify-center text-brand-orange mt-1">📞</div>
                <p>{business.phone}</p>
              </div>
            </div>

            <a 
              href={business.googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-12 inline-block bg-brand-espresso text-brand-cream px-8 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-brand-orange transition-colors"
            >
              Get Directions
            </a>
          </div>

          <div className="aspect-square md:aspect-video bg-gray-200 rounded-3xl overflow-hidden relative shadow-lg">
            {/* Map placeholder image since iframe might be restricted or require API key */}
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop" 
              alt="Location Map" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-brand-espresso/20 flex items-center justify-center pointer-events-none">
              <div className="bg-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3">
                <MapPin className="text-brand-orange" size={24} />
                <span className="font-bold text-lg uppercase tracking-wide">Bun N Brew</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 31. FINAL CTA */}
      <section className="h-screen relative flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2652&auto=format&fit=crop" 
          alt="Next Food Stop" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        <div className="relative z-20 max-w-4xl mx-auto text-brand-cream flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-9xl font-display uppercase tracking-wider leading-[0.9] mb-12 drop-shadow-xl"
          >
            Your Next <br/>Food Stop.
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          >
            <Link to="/menu" className="bg-brand-orange text-white px-8 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-white hover:text-brand-orange transition-colors">
              View Menu
            </Link>
            <button 
              onClick={() => {
                const nav = document.querySelector('header');
                const reserveBtn = nav?.querySelectorAll('button')[0];
                reserveBtn?.click();
              }}
              className="bg-white/10 backdrop-blur-md border border-white text-white px-8 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-white hover:text-brand-espresso transition-colors"
            >
              Reserve Table
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
