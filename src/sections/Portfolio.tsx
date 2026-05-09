import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

import necklace1 from '../assets/necklace1.png';
import necklace2 from '../assets/necklace2.png';
import necklace3 from '../assets/necklace3.png';
import ring1 from '../assets/ring1.png';
import ring2 from '../assets/ring2.png';
import bridal1 from '../assets/bridal1.png';
import bridal2 from '../assets/bridal2.png';
import earrings1 from '../assets/earrings1.png';
import earrings2 from '../assets/earrings2.png';
import bangles1 from '../assets/bangles1.png';
import bangles2 from '../assets/bangles2.png';
import custom1 from '../assets/custom1.png';

const categories = ['All', 'Rings', 'Necklaces', 'Bangles', 'Earrings', 'Bridal Sets', 'Custom'];

interface Piece {
  id: number;
  title: string;
  material: string;
  category: string;
  image: string;
  description: string;
  height: 'tall' | 'medium' | 'short';
}

const pieces: Piece[] = [
  {
    id: 1, title: 'Royal Kundan Necklace', material: '22K Gold · Kundan Stones',
    category: 'Necklaces',
    image: necklace1,
    description: 'An opulent Kundan necklace set in 22K gold with hand-set precious stones. A masterpiece that took 3 weeks to craft.',
    height: 'tall',
  },
  {
    id: 2, title: 'Solitaire Diamond Ring', material: '18K Rose Gold · Diamond',
    category: 'Rings',
    image: ring1,
    description: 'A classic solitaire diamond engagement ring set in 18K rose gold with a four-prong setting.',
    height: 'medium',
  },
  {
    id: 3, title: 'Bridal Temple Set', material: '24K Gold · Ruby',
    category: 'Bridal Sets',
    image: bridal1,
    description: 'A sacred bridal set inspired by South Indian temple jewellery traditions, featuring rubies and emeralds.',
    height: 'tall',
  },
  {
    id: 4, title: 'Filigree Jhumka Earrings', material: '22K Gold · Emerald',
    category: 'Earrings',
    image: earrings1,
    description: 'Delicate filigree jhumka earrings with hand-set emeralds, crafted using traditional techniques.',
    height: 'short',
  },
  {
    id: 5, title: 'Gold Kada Bangles', material: '22K Gold · Plain',
    category: 'Bangles',
    image: bangles1,
    description: 'Traditional gold kadas with intricate hand-engraved floral patterns, sold as a pair.',
    height: 'medium',
  },
  {
    id: 6, title: 'Meenakari Necklace', material: '22K Gold · Enamel',
    category: 'Necklaces',
    image: necklace2,
    description: 'A vibrant Meenakari necklace — the ancient art of enamelling on gold, preserved in every stroke.',
    height: 'medium',
  },
  {
    id: 7, title: 'Ruby Drop Earrings', material: '22K Gold · Ruby',
    category: 'Earrings',
    image: earrings2,
    description: 'Elegant ruby drop earrings set in 22K gold, perfect for special occasions.',
    height: 'medium',
  },
  {
    id: 8, title: 'Diamond Tennis Bracelet', material: '18K White Gold · VS Diamonds',
    category: 'Bangles',
    image: bangles2,
    description: 'A classic tennis bracelet with hand-set diamonds in 18K white gold.',
    height: 'short',
  },
  {
    id: 9, title: 'Heritage Polki Choker', material: '22K Gold · Polki Diamonds',
    category: 'Bridal Sets',
    image: bridal2,
    description: 'A heritage choker set featuring Polki diamonds and traditional craftsmanship.',
    height: 'tall',
  },
  {
    id: 10, title: 'Emerald Cocktail Ring', material: '18K Gold · Emerald',
    category: 'Rings',
    image: ring2,
    description: 'A bold cocktail ring with a centerpiece emerald and diamond halo.',
    height: 'medium',
  },
  {
    id: 11, title: 'Pearl String Necklace', material: '22K Gold · South Sea Pearls',
    category: 'Necklaces',
    image: necklace3,
    description: 'Lustrous South Sea pearls hand-strung with a 22K gold clasp.',
    height: 'medium',
  },
  {
    id: 12, title: 'Bespoke Signet Ring', material: '18K Gold · Onyx',
    category: 'Custom',
    image: custom1,
    description: 'A custom-engraved signet ring with black onyx inlay and personalized crest.',
    height: 'short',
  },
];

function addRipple(e: React.MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

const heightMap = { tall: 380, medium: 280, short: 220 };

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxPiece, setLightboxPiece] = useState<Piece | null>(null);

  const filtered = activeCategory === 'All'
    ? pieces
    : pieces.filter(p => p.category === activeCategory);

  const scrollToCommission = () => {
    setLightboxPiece(null);
    setTimeout(() => document.querySelector('#commission')?.scrollIntoView({ behavior: 'smooth' }), 200);
  };

  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: '#080605' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Gallery" title="My Finest Work" />

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="ripple-btn font-body text-xs tracking-widest uppercase px-5 py-2.5 transition-all duration-300"
              style={{
                border: `1px solid ${activeCategory === cat ? '#C9A84C' : 'rgba(201,168,76,0.2)'}`,
                background: activeCategory === cat ? '#C9A84C' : 'transparent',
                color: activeCategory === cat ? '#080605' : 'rgba(245,236,215,0.6)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-0">
          <AnimatePresence mode="popLayout">
            {filtered.map((piece, i) => (
              <motion.div
                key={piece.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="break-inside-avoid mb-4 img-gold-hover group cursor-pointer"
                onClick={() => setLightboxPiece(piece)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="w-full object-cover"
                    style={{ height: heightMap[piece.height] }}
                    loading="lazy"
                  />
                  <div className="img-gold-overlay" />

                  {/* Hover info overlay */}
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                    style={{ background: 'linear-gradient(to top, rgba(8,6,5,0.9) 0%, transparent 50%)' }}
                  >
                    <h4 className="font-heading text-lg text-cream mb-1" style={{ color: '#F5ECD7' }}>
                      {piece.title}
                    </h4>
                    <p className="font-body text-xs mb-3" style={{ color: 'rgba(201,168,76,0.8)' }}>
                      {piece.material}
                    </p>
                    <div className="flex items-center gap-1" style={{ color: '#C9A84C' }}>
                      <span className="font-body text-xs tracking-widest uppercase">View Details</span>
                      <ChevronRight size={12} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPiece && (
          <motion.div
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8"
            style={{ background: 'rgba(8,6,5,0.95)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPiece(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full glass-card flourish-card grid md:grid-cols-2 overflow-hidden"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ duration: 0.35 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 p-2 transition-colors duration-200"
                style={{ color: 'rgba(245,236,215,0.5)' }}
                onClick={() => setLightboxPiece(null)}
                onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.5)')}
              >
                <X size={20} />
              </button>

              <div className="img-gold-hover overflow-hidden">
                <img
                  src={lightboxPiece.image}
                  alt={lightboxPiece.title}
                  className="w-full h-64 md:h-full object-cover"
                  style={{ minHeight: 300 }}
                />
                <div className="img-gold-overlay" />
              </div>

              <div className="p-8 flex flex-col justify-center">
                <p className="font-body text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A84C' }}>
                  {lightboxPiece.category}
                </p>
                <h3 className="font-heading text-3xl mb-2" style={{ color: '#F5ECD7', fontWeight: 400 }}>
                  {lightboxPiece.title}
                </h3>
                <p className="font-body text-sm mb-5" style={{ color: 'rgba(201,168,76,0.7)' }}>
                  {lightboxPiece.material}
                </p>

                <div style={{ height: 1, background: 'rgba(201,168,76,0.15)', marginBottom: 20 }} />

                <p className="font-body text-base leading-relaxed mb-8" style={{ color: 'rgba(245,236,215,0.65)' }}>
                  {lightboxPiece.description}
                </p>

                <button
                  className="ripple-btn font-body text-sm tracking-[0.2em] uppercase py-4 px-8 transition-all duration-300 self-start"
                  style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C96A)', color: '#080605', fontWeight: 600 }}
                  onClick={e => { addRipple(e); scrollToCommission(); }}
                >
                  Request Similar Piece
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
