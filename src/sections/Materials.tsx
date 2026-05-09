import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const materials = [
  {
    name: '24K Pure Gold',
    purity: '99.9%',
    color: '#FFD700',
    glowColor: 'rgba(255, 215, 0, 0.35)',
    uses: ['Temple Jewellery', 'Coins & Bars', 'Ceremonial Pieces'],
    desc: 'The purest form of gold — soft, radiant, and eternally lustrous. Reserved for sacred and investment pieces.',
  },
  {
    name: '22K Hallmarked Gold',
    purity: '91.6%',
    color: '#C9A84C',
    glowColor: 'rgba(201, 168, 76, 0.35)',
    uses: ['Bridal Jewellery', 'Necklaces', 'Bangles & Kadas'],
    desc: 'The gold of Indian tradition — rich warmth, perfect durability, BIS certified for every piece.',
  },
  {
    name: '18K Rose Gold',
    purity: '75.0%',
    color: '#B76E79',
    glowColor: 'rgba(183, 110, 121, 0.35)',
    uses: ['Engagement Rings', 'Modern Jewellery', 'Diamond Settings'],
    desc: 'A romantic blush tone created by alloying gold with copper. Contemporary, durable, and deeply feminine.',
  },
  {
    name: 'Sterling Silver',
    purity: '92.5%',
    color: '#C0C0C0',
    glowColor: 'rgba(192, 192, 192, 0.3)',
    uses: ['Fashion Jewellery', 'Oxidised Designs', 'Gifting Pieces'],
    desc: 'Gleaming silver crafted into bold, oxidised, and contemporary designs. Hallmarked 925.',
  },
];

const badges = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 L5.82 21.02 L7 14.14 L2 9.27 L8.91 8.26 Z" />
      </svg>
    ),
    label: 'BIS Hallmark Certified',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
      </svg>
    ),
    label: 'Conflict-Free Stones',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21 L16.65 16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
    label: 'Purity Lab Tested',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M14 2 L20 2 L20 8" />
        <path d="M20 2 L13 9" />
        <path d="M4 12 L4 20 Q4 20 4 20 L10 22 L14 20 L14 14" />
        <rect x="4" y="2" width="10" height="10" rx="1" />
      </svg>
    ),
    label: 'Certificate with Every Piece',
  },
];

export default function Materials() {
  return (
    <section id="materials" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: 'rgba(10,8,6,0.98)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Quality Promise" title="Only the Finest Materials" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {materials.map((mat, i) => (
            <motion.div
              key={mat.name}
              className="glass-card flourish-card p-7 group relative overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Metal swatch */}
              <div className="relative mb-6">
                <div
                  className="w-14 h-14 rounded-full transition-all duration-500 group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle at 35% 35%, white 0%, ${mat.color} 30%, ${mat.color} 70%, rgba(0,0,0,0.3) 100%)`,
                    boxShadow: `0 0 20px ${mat.glowColor}, 0 0 40px ${mat.glowColor}`,
                  }}
                />
                <div
                  className="absolute -bottom-2 -right-2 font-body text-xs px-2 py-0.5"
                  style={{
                    background: 'rgba(8,6,5,0.9)',
                    border: '1px solid rgba(201,168,76,0.3)',
                    color: '#C9A84C',
                  }}
                >
                  {mat.purity}
                </div>
              </div>

              <h3
                className="font-heading text-xl mb-2"
                style={{ color: '#F5ECD7', fontWeight: 400 }}
              >
                {mat.name}
              </h3>

              <p
                className="font-body text-sm leading-relaxed mb-5"
                style={{ color: 'rgba(245,236,215,0.5)', fontSize: '0.8rem' }}
              >
                {mat.desc}
              </p>

              <div style={{ height: 1, background: 'rgba(201,168,76,0.1)', marginBottom: 16 }} />

              <div className="space-y-1.5">
                {mat.uses.map(use => (
                  <div key={use} className="flex items-center gap-2">
                    <span style={{ color: mat.color, fontSize: 7 }}>♦</span>
                    <span className="font-body text-xs" style={{ color: 'rgba(245,236,215,0.5)' }}>{use}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {badges.map((badge, i) => (
            <div
              key={badge.label}
              className="flex flex-col items-center text-center py-5 px-4 glass-card group"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div
                className="mb-3 transition-colors duration-300"
                style={{ color: 'rgba(201,168,76,0.6)' }}
              >
                {badge.icon}
              </div>
              <p
                className="font-body text-xs tracking-wider uppercase"
                style={{ color: 'rgba(245,236,215,0.55)' }}
              >
                {badge.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
