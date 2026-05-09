import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const testimonials = [
  {
    text: "Vinod crafted our complete bridal set and I was in tears when I first saw it. Every stone, every detail was exactly as I had imagined — but a hundred times more beautiful. We will treasure this for generations.",
    name: "Srikanth Kathraji",
    occasion: "Bridal Set, 2023",
    stars: 5,
  },
  {
    text: "I brought my grandmother's broken necklace to Vinod for restoration. He not only repaired it perfectly but made it stronger and more beautiful than ever. His respect for the original craftsmanship was profound.",
    name: "Sanjay Sunkam",
    occasion: "Heritage Restoration, 2022",
    stars: 5,
  },
  {
    text: "The engagement ring Vinod made for my proposal was perfection itself. My fiancée couldn't stop crying — the pavé setting and the rose gold band were exactly what she had always dreamed of. Thank you, Vinod.",
    name: "Sampath kammari",
    occasion: "Engagement Ring, 2024",
    stars: 5,
  },
  {
    text: "I commissioned a custom Kundan necklace for my daughter's wedding. Vinod spent hours discussing every element of the design with me. The finished piece was beyond any expectation I had. A true master.",
    name: "Deepa Rani Muchkur",
    occasion: "Wedding Jewellery, 2023",
    stars: 5,
  },
  {
    text: "Our family has been coming to Vinod for 15 years. His integrity, craftsmanship, and patience are unmatched. Every year we commission something new, and every year he surpasses the last. An institution.",
    name: "Rajasekhar Manchiryala",
    occasion: "Long-time Client",
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent(c => (c + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: '#080605' }}>
      <div className="max-w-4xl mx-auto">
        <SectionTitle subtitle="Client Stories" title="Words from Treasured Clients" />

        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -60 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="glass-card flourish-card p-8 md:p-12 text-center relative"
            >
              {/* Opening quote mark */}
              <div
                className="font-heading leading-none mb-4 select-none"
                style={{ fontSize: '6rem', color: 'rgba(201,168,76,0.18)', lineHeight: 0.7 }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="star-gold text-lg">★</span>
                ))}
              </div>

              <blockquote
                className="font-heading text-xl md:text-2xl italic leading-relaxed mb-8"
                style={{ color: 'rgba(245,236,215,0.85)', fontWeight: 300 }}
              >
                "{t.text}"
              </blockquote>

              {/* Divider */}
              <div className="flex items-center justify-center gap-4 mb-5">
                <div style={{ width: 30, height: 1, background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
                <span style={{ color: '#C9A84C', fontSize: 7 }}>♦</span>
                <div style={{ width: 30, height: 1, background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
              </div>

              <p className="font-body text-sm font-medium" style={{ color: '#C9A84C' }}>{t.name}</p>
              <p className="font-body text-xs tracking-wider" style={{ color: 'rgba(245,236,215,0.4)' }}>{t.occasion}</p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 hidden md:flex items-center justify-center w-10 h-10"
            style={{ color: 'rgba(201,168,76,0.5)', border: '1px solid rgba(201,168,76,0.2)', background: 'rgba(8,6,5,0.9)' }}
            onClick={prev}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.6)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)')}
          >
            ‹
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 hidden md:flex items-center justify-center w-10 h-10"
            style={{ color: 'rgba(201,168,76,0.5)', border: '1px solid rgba(201,168,76,0.2)', background: 'rgba(8,6,5,0.9)' }}
            onClick={next}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.6)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)')}
          >
            ›
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className="transition-all duration-300"
              style={{
                width: i === current ? 20 : 6,
                height: 6,
                background: i === current ? '#C9A84C' : 'rgba(201,168,76,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
