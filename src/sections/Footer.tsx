import { Instagram, Facebook, Youtube } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Craft', href: '#craft' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Materials', href: '#materials' },
  { label: 'Commission', href: '#commission' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#050403', borderTop: '1px solid rgba(201,168,76,0.1)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {/* Logo and tagline */}
        <div className="text-center mb-12">
          <h2
            className="font-heading text-3xl md:text-4xl gold-shimmer mb-2"
            style={{ fontWeight: 300, letterSpacing: '0.08em' }}
          >
            Vinod Thummala
          </h2>
          <p
            className="font-body text-xs tracking-[0.35em] uppercase"
            style={{ color: 'rgba(245,236,215,0.35)' }}
          >
            Shirisha Silver merchant and Gold works
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div style={{ width: 50, height: 1, background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4))' }} />
            <span style={{ color: 'rgba(201,168,76,0.5)', fontSize: 8 }}>♦</span>
            <div style={{ width: 50, height: 1, background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
          </div>
          <p
            className="font-body text-xs tracking-[0.2em] mt-4 italic"
            style={{ color: 'rgba(245,236,215,0.25)' }}
          >
            Handcrafted in Nizamabad · Worn Across the World
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={e => { e.preventDefault(); scrollTo(link.href); }}
              className="font-body text-xs tracking-widest uppercase transition-colors duration-300"
              style={{ color: 'rgba(245,236,215,0.35)' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.35)')}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Footer Divider */}
        <div className="flex justify-center mb-12">
          <div style={{ width: 100, height: 1, background: 'rgba(201,168,76,0.1)' }} />
        </div>

        {/* Copyright */}
        <div
          className="text-center pt-8"
          style={{ borderTop: '1px solid rgba(201,168,76,0.07)' }}
        >
          <p className="font-body text-xs" style={{ color: 'rgba(245,236,215,0.2)' }}>
            © {new Date().getFullYear()} Vinod Thummala — Master Goldsmith. All rights reserved.
          </p>
          <p className="font-body text-xs mt-1" style={{ color: 'rgba(245,236,215,0.15)' }}>
            Handcrafted with soul in Amrad, Nizamabad
          </p>
        </div>
      </div>
    </footer>
  );
}
