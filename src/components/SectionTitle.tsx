import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  light?: boolean;
}

export default function SectionTitle({ subtitle, title, light }: SectionTitleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {subtitle && (
        <p
          className="font-body text-xs tracking-[0.35em] uppercase mb-3"
          style={{ color: '#C9A84C' }}
        >
          {subtitle}
        </p>
      )}
      <h2
        className={`font-heading text-4xl md:text-5xl lg:text-6xl section-title-underline pb-3${active ? ' active' : ''}`}
        style={{ color: light ? '#F5ECD7' : '#F5ECD7', fontWeight: 300 }}
      >
        {title}
      </h2>
    </motion.div>
  );
}
