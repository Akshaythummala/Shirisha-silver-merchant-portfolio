import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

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

const steps = [
  {
    num: '01',
    title: 'Share Your Vision',
    desc: 'Tell us your idea, occasion, and inspiration. Even a rough sketch or a photo helps.',
  },
  {
    num: '02',
    title: 'We Design It',
    desc: "We'll present detailed sketches and 3D renders until the design feels exactly right.",
  },
  {
    num: '03',
    title: 'We Craft with Love',
    desc: 'Every piece is handcrafted to perfection and delivered with a certificate of purity.',
  },
];

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(19,15,11,0.7)',
  border: '1px solid rgba(201,168,76,0.18)',
  color: '#F5ECD7',
  padding: '12px 16px',
  fontFamily: 'Jost, sans-serif',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color 0.3s ease',
};

export default function Commission() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', type: '', metal: '', budget: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="commission" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: 'rgba(10,8,6,0.99)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Custom Orders" title="Commission Your Dream Piece" />

        {/* 3-step mini guide */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="relative text-center py-8 px-6 glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div
                className="font-heading text-6xl mb-2 select-none"
                style={{ color: 'rgba(201,168,76,0.12)', lineHeight: 1 }}
              >
                {step.num}
              </div>
              <h4
                className="font-heading text-xl mb-3"
                style={{ color: '#F5ECD7', fontWeight: 400 }}
              >
                {step.title}
              </h4>
              <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(245,236,215,0.5)' }}>
                {step.desc}
              </p>
              {i < 2 && (
                <div
                  className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-lg z-10"
                  style={{ color: 'rgba(201,168,76,0.4)' }}
                >
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Commission form */}
        <motion.div
          className="glass-card flourish-card p-8 md:p-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {submitted ? (
            <div className="text-center py-12">
              <div
                className="w-16 h-16 mx-auto mb-6 flex items-center justify-center"
                style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)' }}
              >
                <span style={{ color: '#C9A84C', fontSize: 28 }}>♦</span>
              </div>
              <h3 className="font-heading text-3xl mb-3" style={{ color: '#F5ECD7', fontWeight: 300 }}>
                Your Commission is Received
              </h3>
              <p className="font-body text-base" style={{ color: 'rgba(245,236,215,0.6)' }}>
                Thank you for reaching out. We will contact you within 24 hours to begin your journey.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                    Full Name *
                  </label>
                  <input
                    name="name" required value={form.name} onChange={handleChange}
                    placeholder="Your name"
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                  />
                </div>
                <div>
                  <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                    Phone Number *
                  </label>
                  <input
                    name="phone" required value={form.phone} onChange={handleChange}
                    placeholder="+91 98765 43210"
                    style={inputStyle}
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                  Email Address *
                </label>
                <input
                  name="email" type="email" required value={form.email} onChange={handleChange}
                  placeholder="your@email.com"
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                    Jewellery Type
                  </label>
                  <select
                    name="type" value={form.type} onChange={handleChange}
                    style={{ ...inputStyle, appearance: 'none' }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                  >
                    <option value="" style={{ background: '#130F0B' }}>Select type</option>
                    {['Ring', 'Necklace', 'Bracelet / Bangle', 'Earrings', 'Bridal Set', 'Pendant', 'Other'].map(t => (
                      <option key={t} value={t} style={{ background: '#130F0B' }}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                    Metal Preference
                  </label>
                  <select
                    name="metal" value={form.metal} onChange={handleChange}
                    style={{ ...inputStyle, appearance: 'none' }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                  >
                    <option value="" style={{ background: '#130F0B' }}>Select metal</option>
                    {['24K Pure Gold', '22K Hallmarked Gold', '18K Gold', '18K Rose Gold', 'Sterling Silver', 'No Preference'].map(m => (
                      <option key={m} value={m} style={{ background: '#130F0B' }}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                  Budget Range
                </label>
                <select
                  name="budget" value={form.budget} onChange={handleChange}
                  style={{ ...inputStyle, appearance: 'none' }}
                  onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                >
                  <option value="" style={{ background: '#130F0B' }}>Select range</option>
                  {['Under ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹2,00,000', '₹2,00,000 – ₹5,00,000', 'Above ₹5,00,000'].map(b => (
                    <option key={b} value={b} style={{ background: '#130F0B' }}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                  Your Vision / Design Idea
                </label>
                <textarea
                  name="message" rows={4} value={form.message} onChange={handleChange}
                  placeholder="Describe your dream piece — occasion, style, stones, any reference images you have in mind..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                  onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="ripple-btn w-full font-body text-sm tracking-[0.25em] uppercase py-4 transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #A07830, #C9A84C, #E8C96A, #C9A84C, #A07830)',
                    backgroundSize: '200% auto',
                    color: '#080605',
                    fontWeight: 600,
                  }}
                  onClick={addRipple}
                  onMouseEnter={e => (e.currentTarget.style.backgroundPosition = 'right center')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundPosition = 'left center')}
                >
                  Begin My Commission
                </button>
                <p
                  className="text-center font-body text-xs mt-4 tracking-wide"
                  style={{ color: 'rgba(245,236,215,0.35)' }}
                >
                  All commissions include a personal consultation · Response within 24 hours
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
