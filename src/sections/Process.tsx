import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const steps = [
  {
    num: '01',
    title: 'Consultation & Design',
    desc: 'We sit together, discuss your vision, and sketch the blueprint of your dream piece.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <path d="M6 26 L6 8 Q6 6 8 6 L24 6 Q26 6 26 8 L26 22 Q26 24 24 24 L10 24 Z" />
        <line x1="10" y1="11" x2="22" y2="11" />
        <line x1="10" y1="15" x2="18" y2="15" />
        <line x1="10" y1="19" x2="16" y2="19" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Metal Selection',
    desc: 'Finest gold alloys selected by purity and lustre, sourced from trusted refineries.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <path d="M6 22 L16 10 L26 22 Z" />
        <ellipse cx="16" cy="22" rx="10" ry="3" />
        <line x1="16" y1="10" x2="16" y2="6" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Casting & Shaping',
    desc: 'Molten gold poured into precision moulds, then shaped by skilled hands over hours.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <circle cx="16" cy="16" r="10" />
        <path d="M10 16 Q13 10 16 16 Q19 22 22 16" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Stone Setting',
    desc: 'Each precious stone set with tweezers and a loupe — one breath at a time.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <polygon points="16,4 22,10 26,10 22,16 24,24 16,20 8,24 10,16 6,10 10,10" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Polishing & Finishing',
    desc: 'Hours of hand polishing until the metal glows with an inner light of its own.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <circle cx="16" cy="16" r="8" />
        <path d="M16 6 L16 4 M16 28 L16 26 M6 16 L4 16 M28 16 L26 16" />
        <path d="M9 9 L7.5 7.5 M24.5 24.5 L23 23 M9 23 L7.5 24.5 M24.5 7.5 L23 9" />
      </svg>
    ),
  },
  {
    num: '06',
    title: 'Quality & Delivery',
    desc: 'A final purity test, certification, and a handover that you will remember forever.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <path d="M16 4 C8 4 5 9 5 14 C5 22 11 27 16 30 C21 27 27 22 27 14 C27 9 24 4 16 4Z" />
        <path d="M11 16 L14 19 L21 12" />
      </svg>
    ),
  },
];

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineWidth, setLineWidth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setLineWidth(100), 200);
        }
      },
      { threshold: 0.3 }
    );
    if (lineRef.current) observer.observe(lineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: 'rgba(9,7,5,0.95)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="The Journey" title="From Raw Gold to Heirloom" />

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block relative mb-20" ref={lineRef}>
          {/* Connecting line */}
          <div
            className="absolute top-8 left-0 right-0 h-px"
            style={{ background: 'rgba(201,168,76,0.12)' }}
          >
            <div
              className="h-full"
              style={{
                width: `${lineWidth}%`,
                background: 'linear-gradient(90deg, #C9A84C, #E8C96A)',
                transition: 'width 2.5s ease 0.3s',
                boxShadow: '0 0 8px rgba(201,168,76,0.3)',
              }}
            />
          </div>

          <div className="grid grid-cols-6 gap-4 relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                {/* Circle node */}
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6 relative z-10"
                  style={{
                    background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
                    border: '1px solid rgba(201,168,76,0.4)',
                  }}
                >
                  <div style={{ color: '#C9A84C' }}>{step.icon}</div>
                </div>

                <span
                  className="font-heading text-4xl mb-1"
                  style={{ color: 'rgba(201,168,76,0.15)', fontWeight: 300, lineHeight: 1 }}
                >
                  {step.num}
                </span>
                <h4
                  className="font-heading text-base mb-2 leading-tight"
                  style={{ color: '#F5ECD7', fontWeight: 400 }}
                >
                  {step.title}
                </h4>
                <p
                  className="font-body text-xs leading-relaxed"
                  style={{ color: 'rgba(245,236,215,0.45)' }}
                >
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden space-y-0 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="flex gap-6 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Vertical line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 flex-shrink-0 flex items-center justify-center"
                  style={{ border: '1px solid rgba(201,168,76,0.3)', background: 'rgba(201,168,76,0.06)' }}
                >
                  <div style={{ color: '#C9A84C' }}>{step.icon}</div>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 my-2" style={{ background: 'rgba(201,168,76,0.15)', minHeight: 24 }} />
                )}
              </div>

              <div className="pb-8">
                <span className="font-heading text-sm" style={{ color: 'rgba(201,168,76,0.4)' }}>{step.num}</span>
                <h4 className="font-heading text-xl mb-2" style={{ color: '#F5ECD7', fontWeight: 400 }}>{step.title}</h4>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(245,236,215,0.5)' }}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote block */}
        <motion.div
          className="text-center py-12 px-8 relative flourish-card"
          style={{
            borderTop: '1px solid rgba(201,168,76,0.12)',
            borderBottom: '1px solid rgba(201,168,76,0.12)',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="font-heading text-6xl md:text-8xl leading-none mb-4 select-none"
            style={{ color: 'rgba(201,168,76,0.12)', lineHeight: 0.8 }}
          >
            "
          </div>
          <blockquote
            className="font-heading text-2xl md:text-3xl lg:text-4xl italic leading-relaxed"
            style={{ color: '#F5ECD7', fontWeight: 300, maxWidth: 700, margin: '0 auto' }}
          >
            Gold does not fear the fire. Neither does true craftsmanship.
          </blockquote>
          <div
            className="mt-6 flex items-center justify-center gap-4"
          >
            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, #C9A84C)' }} />
            <span style={{ color: '#C9A84C', fontSize: 8 }}>♦</span>
            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, #C9A84C, transparent)' }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
