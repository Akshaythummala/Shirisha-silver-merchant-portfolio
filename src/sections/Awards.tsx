import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const badges = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <path d="M24 4 L29 17 L44 17 L32 26 L36 40 L24 32 L12 40 L16 26 L4 17 L19 17 Z" />
      </svg>
    ),
    title: 'National Jewellery Award',
    year: '2019',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <rect x="8" y="8" width="32" height="32" rx="2" />
        <path d="M16 24 L20 28 L32 16" />
        <circle cx="24" cy="24" r="8" />
      </svg>
    ),
    title: 'GIA Certified Craftsman',
    year: '2015',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <circle cx="24" cy="24" r="18" />
        <path d="M24 10 L26.5 17 L34 17 L28 21.5 L30.5 29 L24 24.5 L17.5 29 L20 21.5 L14 17 L21.5 17 Z" />
      </svg>
    ),
    title: 'BIS Master Goldsmith',
    year: '2012',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <path d="M8 40 L8 18 L24 8 L40 18 L40 40 Z" />
        <path d="M16 40 L16 28 L24 24 L32 28 L32 40" />
        <line x1="24" y1="8" x2="24" y2="16" />
      </svg>
    ),
    title: 'Mumbai Artisan Summit',
    year: '2020',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <path d="M12 36 L12 24 Q12 12 24 12 Q36 12 36 24 L36 36" />
        <line x1="8" y1="36" x2="40" y2="36" />
        <line x1="24" y1="12" x2="24" y2="6" />
        <line x1="18" y1="8" x2="30" y2="8" />
      </svg>
    ),
    title: 'Heritage Craft Preservation',
    year: '2021',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <circle cx="24" cy="20" r="10" />
        <path d="M14 30 L8 44 L24 36 L40 44 L34 30" />
      </svg>
    ),
    title: 'Vogue India — Top Jeweller',
    year: '2022',
  },
];

export default function Awards() {
  return (
    <section id="awards" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: '#080605' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Recognition" title="A Legacy of Excellence" />

        <div className="overflow-hidden relative">
          {/* Gradient fade edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, #080605, transparent)' }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(270deg, #080605, transparent)' }}
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.title}
                className="glass-card p-6 flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <div
                  className="mb-4 transition-colors duration-300"
                  style={{ color: 'rgba(201,168,76,0.5)' }}
                >
                  {badge.icon}
                </div>
                <h4
                  className="font-heading text-base leading-tight mb-1"
                  style={{ color: '#F5ECD7', fontWeight: 400, fontSize: '0.9rem' }}
                >
                  {badge.title}
                </h4>
                <span
                  className="font-body text-xs tracking-widest"
                  style={{ color: 'rgba(201,168,76,0.5)' }}
                >
                  {badge.year}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience highlights */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {[
            { val: '12+', label: 'Industry Awards' },
            { val: '8', label: 'International Exhibitions' },
            { val: '3', label: 'Media Features' },
            { val: '2', label: 'Documentaries Featured' },
          ].map(item => (
            <div key={item.label} className="text-center py-5 px-4" style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }}>
              <div className="font-heading text-4xl mb-1 gold-shimmer">{item.val}</div>
              <div className="font-body text-xs tracking-widest uppercase" style={{ color: 'rgba(245,236,215,0.45)' }}>
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
