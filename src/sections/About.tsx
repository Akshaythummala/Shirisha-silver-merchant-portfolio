import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import vinodImg from '../assets/vinod.jpg';

const stats = [
  { value: 25, suffix: '+', label: 'Years of Mastery' },
  { value: 1000, suffix: '+', label: 'Pieces Crafted' },
  { value: 500, suffix: '+', label: 'Happy Families' },
  { value: 100, suffix: '%', label: 'Handcrafted' },
];

const values = [
  'Purity Guaranteed',
  'Lifetime Craftsmanship',
  'Custom Designs',
  'Conflict-Free Stones',
  'BIS Certified Materials',
];

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const step = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= value) { setCount(value); clearInterval(timer); }
            else setCount(Math.floor(current));
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-4xl md:text-5xl mb-1" style={{ color: '#C9A84C', fontWeight: 300 }}>
        {count}{suffix}
      </div>
      <div className="font-body text-xs tracking-widest uppercase" style={{ color: 'rgba(245,236,215,0.55)' }}>
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
      <SectionTitle subtitle="The Artisan" title="Meet Vinod Thummala" />

      <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
        {/* Portrait */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="relative overflow-hidden img-gold-hover"
            style={{
              border: '1px solid rgba(201,168,76,0.3)',
              padding: '12px',
              background: 'rgba(19,15,11,0.6)',
            }}
          >
            {/* Corner ornaments */}
            <div className="absolute top-2 left-2 w-6 h-6" style={{ borderTop: '1px solid #C9A84C', borderLeft: '1px solid #C9A84C' }} />
            <div className="absolute top-2 right-2 w-6 h-6" style={{ borderTop: '1px solid #C9A84C', borderRight: '1px solid #C9A84C' }} />
            <div className="absolute bottom-2 left-2 w-6 h-6" style={{ borderBottom: '1px solid #C9A84C', borderLeft: '1px solid #C9A84C' }} />
            <div className="absolute bottom-2 right-2 w-6 h-6" style={{ borderBottom: '1px solid #C9A84C', borderRight: '1px solid #C9A84C' }} />

            <img
              src={vinodImg}
              alt="Master Goldsmith Vinod Thummala"
              className="w-full object-cover"
              style={{ height: 520, objectPosition: 'top center' }}
              loading="lazy"
            />
            <div className="img-gold-overlay" />
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-6 -right-6 glass-card px-6 py-4 text-center"
            style={{ border: '1px solid rgba(201,168,76,0.25)' }}
          >
            <div className="font-heading text-3xl gold-shimmer" style={{ fontWeight: 300 }}>25+</div>
            <div className="font-body text-xs tracking-widest uppercase" style={{ color: 'rgba(245,236,215,0.5)' }}>
              Years of Mastery
            </div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p
            className="font-body text-xs tracking-[0.35em] uppercase mb-4"
            style={{ color: '#C9A84C' }}
          >
            ♦ &nbsp; My Story
          </p>

          <h3
            className="font-heading text-3xl md:text-4xl mb-6 leading-snug"
            style={{ color: '#F5ECD7', fontWeight: 300 }}
          >
            A Lifetime Devoted to the{' '}
            <em style={{ color: '#C9A84C', fontStyle: 'italic' }}>Sacred Art</em>{' '}
            of Gold
          </h3>

          <div className="space-y-4 mb-8" style={{ color: 'rgba(245,236,215,0.7)', lineHeight: 1.85 }}>
            <p className="font-body text-base">
              For over 25 years, I have shaped raw silver and gold into wearable stories. Every piece born from my workshop in Amrad, Nizamabad, is a testament to the patience, passion, and decades of mastered skill passed down through my family.
            </p>
            <p className="font-body text-base">
              My journey began with a deep respect for the sacred art of goldsmithing. I believe that true craftsmanship is a conversation between the artisan, the metal, and the person who wears it. At Shirisha Silver, each creation carries a fragment of that soul.
            </p>
            <p className="font-body text-base">
              Today, my work serves the families of Telangana and beyond — from sacred temple offerings to cherished family heirlooms that celebrate the most precious moments of life.
            </p>
          </div>

          {/* Values list */}
          <div className="space-y-3">
            {values.map((v, i) => (
              <motion.div
                key={v}
                className="flex items-center gap-3 font-body text-sm"
                style={{ color: 'rgba(245,236,215,0.75)' }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
              >
                <span style={{ color: '#C9A84C', fontSize: 9 }}>♦</span>
                {v}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12"
        style={{
          borderTop: '1px solid rgba(201,168,76,0.12)',
          borderBottom: '1px solid rgba(201,168,76,0.12)',
          padding: '2.5rem 0',
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {stats.map(s => (
          <StatCounter key={s.label} {...s} />
        ))}
      </motion.div>
    </section>
  );
}
