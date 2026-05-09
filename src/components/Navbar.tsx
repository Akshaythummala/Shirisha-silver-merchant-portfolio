import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Craft', href: '#craft' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Materials', href: '#materials' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(8, 6, 5, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : 'none',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={e => { e.preventDefault(); handleLink('#hero'); }}
            className="flex flex-col leading-none group"
          >
            <span
              className="font-heading text-xl tracking-[0.15em] gold-shimmer"
              style={{ fontSize: '1.4rem' }}
            >
              Vinod Thummala
            </span>
            <span
              className="font-body text-[10px] tracking-[0.35em] uppercase"
              style={{ color: 'rgba(245,236,215,0.45)' }}
            >
              Master Goldsmith
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); handleLink(link.href); }}
                className="font-body text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ color: 'rgba(245,236,215,0.6)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.6)')}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#commission"
              onClick={e => { e.preventDefault(); handleLink('#commission'); }}
              className="ripple-btn font-body text-xs tracking-widest uppercase px-5 py-2 border transition-all duration-300"
              style={{
                borderColor: '#C9A84C',
                color: '#C9A84C',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#C9A84C';
                e.currentTarget.style.color = '#080605';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#C9A84C';
              }}
            >
              Commission
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2"
            style={{ color: '#C9A84C' }}
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[999] lg:hidden flex flex-col"
            style={{ background: 'rgba(8,6,5,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'rgba(201,168,76,0.15)' }}>
              <div className="flex flex-col">
                <span className="font-heading text-xl gold-shimmer leading-none">Vinod Thummala</span>
                <span className="font-body text-[10px] tracking-widest uppercase mt-1" style={{ color: 'rgba(245,236,215,0.4)' }}>
                  Master Goldsmith
                </span>
              </div>
              <button onClick={() => setMobileOpen(false)} style={{ color: '#C9A84C' }}>
                <X size={22} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {[...navLinks, { label: 'Commission', href: '#commission' }].map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={e => { e.preventDefault(); handleLink(link.href); }}
                  className="font-heading text-3xl tracking-widest"
                  style={{ color: 'rgba(245,236,215,0.8)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.8)')}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
