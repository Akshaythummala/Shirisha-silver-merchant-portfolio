import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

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

interface Particle {
  x: number; y: number; vx: number; vy: number;
  size: number; opacity: number; life: number; maxLife: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.5 - 0.1,
      size: Math.random() * 2 + 0.5,
      opacity: 0,
      life: 0,
      maxLife: Math.random() * 200 + 100,
    });

    for (let i = 0; i < 80; i++) {
      const p = spawn();
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    const colors = ['#C9A84C', '#E8C96A', '#F5ECD7', '#B76E79'];

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      while (particles.length < 80) particles.push(spawn());

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        const progress = p.life / p.maxLife;
        p.opacity = progress < 0.2
          ? progress / 0.2
          : progress > 0.8
          ? (1 - progress) / 0.2
          : 1;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const color = colors[Math.floor(Math.random() * colors.length * 10) % colors.length];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = p.opacity * 0.7;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleScroll = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCommission = () => {
    document.querySelector('#commission')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#080605' }}
    >
      {/* Hero background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/3266700/pexels-photo-3266700.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Goldsmith at work"
          className="w-full h-full object-cover opacity-20"
          loading="eager"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(8,6,5,0.5) 0%, rgba(8,6,5,0.3) 50%, rgba(8,6,5,0.9) 100%)'
        }} />
      </div>

      {/* Gold particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          className="font-body text-xs tracking-[0.5em] uppercase mb-6"
          style={{ color: '#C9A84C' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Shirisha Silver merchant and Gold works · Nizamabad
        </motion.p>

        <motion.h1
          className="font-heading mb-6 leading-tight"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)', fontWeight: 300 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <span className="gold-shimmer">Vinod Thummala</span>
          <br />
          <span style={{ color: '#F5ECD7' }}>Master Goldsmith</span>
        </motion.h1>

        <motion.p
          className="font-body text-lg md:text-xl mb-12 tracking-wider"
          style={{ color: 'rgba(245,236,215,0.65)', letterSpacing: '0.12em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          25+ years of expertise&nbsp;&nbsp;·&nbsp;&nbsp;Handcrafted with Soul
        </motion.p>

        {/* Ornamental line */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, transparent, #C9A84C)' }} />
          <span style={{ color: '#C9A84C', fontSize: 10 }}>♦</span>
          <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, #C9A84C, transparent)' }} />
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <button
            className="ripple-btn font-body text-sm tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #E8C96A, #C9A84C)',
              color: '#080605',
              fontWeight: 600,
            }}
            onClick={e => { addRipple(e); handleScroll(); }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            Explore My Craft
          </button>
          <button
            className="ripple-btn font-body text-sm tracking-[0.25em] uppercase px-10 py-4 border transition-all duration-300"
            style={{
              borderColor: '#C9A84C',
              color: '#C9A84C',
              background: 'transparent',
            }}
            onClick={e => { addRipple(e); handleCommission(); }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(201,168,76,0.08)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Commission a Piece
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="scroll-bounce absolute bottom-10 left-1/2 z-20 flex flex-col items-center gap-2"
        style={{ transform: 'translateX(-50%)' }}
        onClick={handleScroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span
          className="font-body text-[10px] tracking-[0.3em] uppercase"
          style={{ color: 'rgba(201,168,76,0.6)' }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 16,
            height: 16,
            background: '#C9A84C',
            transform: 'rotate(45deg)',
            boxShadow: '0 0 10px rgba(201,168,76,0.5)',
          }}
        />
      </motion.button>
    </section>
  );
}
