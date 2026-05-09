import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const skills = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="20" r="6" />
        <path d="M20 6 L20 14 M20 26 L20 34 M6 20 L14 20 M26 20 L34 20" />
      </svg>
    ),
    title: 'Custom Ring Design',
    desc: 'Bespoke rings crafted from your vision — engagement, wedding, anniversary.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <polygon points="20,4 28,14 36,14 30,22 32,32 20,26 8,32 10,22 4,14 12,14" />
      </svg>
    ),
    title: 'Stone Setting',
    desc: 'Bezel, pavé, prong, channel — every technique for every stone.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M8 32 Q8 8 20 8 Q32 8 32 20 Q32 30 24 32 L16 32 Z" />
        <path d="M14 24 L20 12 L26 24" />
        <line x1="12" y1="28" x2="28" y2="28" />
      </svg>
    ),
    title: 'Gold Casting & Pouring',
    desc: 'Traditional lost-wax casting and modern investment casting methods.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M8 20 Q14 10 20 14 Q26 18 32 8" />
        <path d="M10 28 Q16 18 22 22 Q28 26 34 16" />
        <circle cx="20" cy="32" r="3" />
        <line x1="20" y1="29" x2="20" y2="25" />
      </svg>
    ),
    title: 'Engraving & Etching',
    desc: 'Hand engraving, laser precision, and acid-etching for lasting inscriptions.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M20 4 C10 4 6 10 6 16 C6 26 14 32 20 36 C26 32 34 26 34 16 C34 10 30 4 20 4Z" />
        <path d="M14 18 L18 22 L26 14" />
      </svg>
    ),
    title: 'Bridal & Wedding Jewellery',
    desc: 'Complete bridal sets — necklace, earrings, bangles, maang tikka, and more.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M12 28 L8 32 M28 12 L32 8" />
        <rect x="10" y="10" width="20" height="20" rx="2" transform="rotate(45 20 20)" />
        <circle cx="20" cy="20" r="4" />
      </svg>
    ),
    title: 'Repair & Restoration',
    desc: 'Breathing new life into heirlooms — repairs, resizing, replating, and polishing.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M8 12 L20 6 L32 12 L32 28 L20 34 L8 28 Z" />
        <path d="M8 12 L20 18 L32 12" />
        <line x1="20" y1="18" x2="20" y2="34" />
      </svg>
    ),
    title: 'Antique Recreation',
    desc: 'Faithful recreations of vintage and antique jewellery styles and motifs.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8">
        <path d="M20 6 L24 14 L34 14 L26 20 L29 30 L20 24 L11 30 L14 20 L6 14 L16 14 Z" />
        <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.4" />
      </svg>
    ),
    title: 'Temple & Traditional',
    desc: 'Divine temple jewellery, Kundan, Polki, and regional traditional designs.',
  },
];

export default function Skills() {
  return (
    <section id="craft" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: 'rgba(12,9,7,0.8)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Expertise" title="The Art of Goldsmithing" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              className="glass-card flourish-card rounded-none p-7 group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              {/* Icon */}
              <div
                className="mb-5 transition-colors duration-300"
                style={{ color: 'rgba(201,168,76,0.6)' }}
              >
                <div className="group-hover:text-gold transition-colors duration-300" style={{ color: 'rgba(201,168,76,0.6)' }}>
                  {skill.icon}
                </div>
              </div>

              {/* Decorative line */}
              <div
                className="mb-4"
                style={{
                  width: 30,
                  height: 1,
                  background: 'rgba(201,168,76,0.35)',
                  transition: 'width 0.3s ease',
                }}
              />

              <h3
                className="font-heading text-xl mb-3 leading-tight"
                style={{ color: '#F5ECD7', fontWeight: 400 }}
              >
                {skill.title}
              </h3>

              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: 'rgba(245,236,215,0.5)' }}
              >
                {skill.desc}
              </p>

              {/* Hover indicator */}
              <div
                className="mt-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <span style={{ color: '#C9A84C', fontSize: 8 }}>♦</span>
                <span
                  className="font-body text-xs tracking-widest uppercase"
                  style={{ color: '#C9A84C' }}
                >
                  Learn More
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
