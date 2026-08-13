import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-brand-cream pb-24">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-display uppercase tracking-wider text-brand-espresso leading-[0.9] mb-8"
            >
              More than <br/><span className="text-brand-orange">a quick bite.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-serif text-xl md:text-2xl text-brand-espresso/80 leading-relaxed max-w-lg"
            >
              We believe that good food and fresh coffee are meant to be shared. Bun N Brew is your local spot in Akurdi to slow down, catch up, and enjoy the moment.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
              alt="Cafe culture" 
              className="w-full h-full object-cover" 
            />
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-32">
          
          {/* Pillar 1: BUN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="order-2 md:order-1"
            >
              <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider text-brand-espresso mb-6">Bun.</h2>
              <p className="font-serif text-xl text-brand-espresso/80 leading-relaxed">
                Our food is crafted for those who love bold flavors. From classic smashed patties to fresh, crispy buns, we focus on quality ingredients that hit the spot every single time.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="order-1 md:order-2 aspect-square rounded-full overflow-hidden shadow-xl"
            >
              <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2592&auto=format&fit=crop" alt="Bun" className="w-full h-full object-cover" />
            </motion.div>
          </div>

          {/* Pillar 2: BREW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl"
            >
              <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2671&auto=format&fit=crop" alt="Brew" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider text-brand-espresso mb-6">Brew.</h2>
              <p className="font-serif text-xl text-brand-espresso/80 leading-relaxed">
                Coffee isn't just a drink; it's the start of a conversation. We serve carefully roasted, perfectly extracted espresso that pairs beautifully with our food or stands strong on its own.
              </p>
            </motion.div>
          </div>

          {/* Pillar 3: VIBE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="order-2 md:order-1"
            >
              <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wider text-brand-espresso mb-6">Vibe.</h2>
              <p className="font-serif text-xl text-brand-espresso/80 leading-relaxed">
                Warm lighting, great music, and a welcoming atmosphere. Whether you're flying solo with a book or gathering the whole crew, the vibe here is always exactly right.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="order-1 md:order-2 aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"
            >
              <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2574&auto=format&fit=crop" alt="Vibe" className="w-full h-full object-cover" />
            </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
}
