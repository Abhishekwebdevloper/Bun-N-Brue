import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Instagram } from 'lucide-react';
import { business } from '../data/business';

const galleryImages = [
  { id: 1, category: 'FOOD', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop', type: 'large' },
  { id: 2, category: 'COFFEE', url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop', type: 'portrait' },
  { id: 3, category: 'MOMENTS', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop', type: 'landscape' },
  { id: 4, category: 'FOOD', url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1200&auto=format&fit=crop', type: 'square' },
  { id: 5, category: 'INTERIOR', url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop', type: 'portrait' },
  { id: 6, category: 'FOOD', url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop', type: 'landscape' },
  { id: 7, category: 'COFFEE', url: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1200&auto=format&fit=crop', type: 'square' },
  { id: 8, category: 'FOOD', url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop', type: 'large' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-brand-cream pb-24">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6 md:px-12 text-center">
        <h1 className="text-6xl md:text-9xl font-display uppercase tracking-wider text-brand-espresso mb-4">
          The Bun N Brew <br/><span className="text-brand-orange">Moments.</span>
        </h1>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryImages.map((img) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                className="break-inside-avoid cursor-pointer overflow-hidden rounded-2xl group relative"
                onClick={() => setSelectedImage(img.url)}
              >
                <img 
                  src={img.url} 
                  alt={img.category} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-brand-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-brand-cream font-display uppercase tracking-widest text-lg">
                    {img.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-espresso/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-brand-cream hover:text-brand-orange transition-colors z-[110]"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              src={selectedImage}
              alt="Fullscreen"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl cursor-default"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instagram */}
      <section className="px-6 md:px-12 py-24 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-16 h-16 bg-brand-cream text-brand-orange rounded-full flex items-center justify-center mx-auto mb-6">
            <Instagram size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wider text-brand-espresso mb-8">
            Follow Bun N Brew
          </h2>
          <p className="font-serif text-xl text-brand-espresso/70 mb-12 max-w-lg mx-auto">
            Stay updated with our latest additions, behind the scenes, and daily good vibes.
          </p>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-orange text-white px-10 py-4 rounded-full font-display uppercase tracking-widest text-lg hover:bg-brand-espresso transition-colors shadow-lg"
          >
            Follow Us on Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
