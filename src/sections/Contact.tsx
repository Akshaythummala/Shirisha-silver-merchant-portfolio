import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';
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

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(19,15,11,0.7)',
  border: '1px solid rgba(201,168,76,0.18)',
  color: '#F5ECD7',
  padding: '11px 14px',
  fontFamily: 'Jost, sans-serif',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color 0.3s ease',
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setMsg(m => ({ ...m, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-20" style={{ background: 'rgba(9,7,5,0.98)' }}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Find Us" title="Visit the Workshop" />

        {/* Availability tag */}
        <motion.div
          className="flex justify-center mb-14"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div
            className="flex items-center gap-3 px-6 py-3 font-body text-sm tracking-wider"
            style={{
              border: '1px solid rgba(201,168,76,0.3)',
              background: 'rgba(201,168,76,0.05)',
              color: '#C9A84C',
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: '#4CAF50', boxShadow: '0 0 8px rgba(76,175,80,0.7)', display: 'inline-block' }}
            />
            Currently Accepting Custom Orders
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-6 mb-10">
              {[
                {
                  icon: <MapPin size={18} />,
                  label: 'Workshop Address',
                  value: 'Shop No 4-48, Opposite munnurukaapu sangam\nAmrad, Nizamabad, Telangana — 503 003\nIndia',
                },
                {
                  icon: <Phone size={18} />,
                  label: 'Phone & WhatsApp',
                  value: '+91 98668 65338',
                  href: 'tel:+919866865338',
                },
                {
                  icon: <Mail size={18} />,
                  label: 'Email',
                  value: 'vinod@shirishasilver.com',
                  href: 'mailto:vinod@shirishasilver.com',
                },
                {
                  icon: <Clock size={18} />,
                  label: 'Working Hours',
                  value: 'Mon – Sat: 10:00 AM – 7:00 PM\nSunday: By Appointment Only',
                },
              ].map(item => (
                <div key={item.label} className="flex gap-4">
                  <div
                    className="mt-1 flex-shrink-0 w-9 h-9 flex items-center justify-center"
                    style={{ border: '1px solid rgba(201,168,76,0.25)', color: '#C9A84C' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-body text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,168,76,0.6)' }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-sm leading-relaxed"
                        style={{ color: 'rgba(245,236,215,0.75)', textDecoration: 'none' }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#C9A84C')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.75)')}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        className="font-body text-sm leading-relaxed whitespace-pre-line"
                        style={{ color: 'rgba(245,236,215,0.75)' }}
                      >
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Contact Button */}
            <div className="mt-10">
              <p className="font-body text-xs tracking-widest uppercase mb-4" style={{ color: 'rgba(201,168,76,0.5)' }}>
                Direct Inquiry
              </p>
              <a
                href="https://wa.me/919866865338"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 font-body text-sm tracking-widest uppercase transition-all duration-300"
                style={{
                  border: '1px solid #25D366',
                  color: '#25D366',
                  background: 'rgba(37,211,102,0.05)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#25D366';
                  e.currentTarget.style.color = '#080605';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(37,211,102,0.05)';
                  e.currentTarget.style.color = '#25D366';
                }}
              >
                <Phone size={18} />
                Message on WhatsApp
              </a>
            </div>

            {/* Map embed placeholder */}
            <div
              className="mt-8 overflow-hidden"
              style={{
                height: 220,
                background: 'rgba(19,15,11,0.6)',
                border: '1px solid rgba(201,168,76,0.12)',
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15124.364448555248!2d78.1157!3d18.672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcddb3a5a5a5a5b%3A0x5a5a5a5a5a5a5a5a!2sAmrad%2C%20Telangana%20503003!5e0!3m2!1sen!2sin!4v1715230000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(1.2)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            className="glass-card flourish-card p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div
                  className="w-14 h-14 mb-6 flex items-center justify-center"
                  style={{ border: '1px solid rgba(201,168,76,0.3)' }}
                >
                  <span style={{ color: '#C9A84C', fontSize: 24 }}>♦</span>
                </div>
                <h3 className="font-heading text-2xl mb-3" style={{ color: '#F5ECD7', fontWeight: 300 }}>
                  Message Received
                </h3>
                <p className="font-body text-sm" style={{ color: 'rgba(245,236,215,0.5)' }}>
                  We'll respond within 24 hours. Thank you for reaching out.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-2xl mb-6" style={{ color: '#F5ECD7', fontWeight: 400 }}>
                  Send a Message
                </h3>
                <form
                  className="space-y-4"
                  onSubmit={e => { e.preventDefault(); setSent(true); }}
                >
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                      Name *
                    </label>
                    <input
                      name="name" required value={msg.name} onChange={handleChange}
                      placeholder="Your name"
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                      Email *
                    </label>
                    <input
                      name="email" type="email" required value={msg.email} onChange={handleChange}
                      placeholder="your@email.com"
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase block mb-2" style={{ color: 'rgba(201,168,76,0.7)' }}>
                      Message *
                    </label>
                    <textarea
                      name="message" rows={5} required value={msg.message} onChange={handleChange}
                      placeholder="How can we help you?"
                      style={{ ...inputStyle, resize: 'vertical' }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(201,168,76,0.5)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(201,168,76,0.18)')}
                    />
                  </div>
                  <button
                    type="submit"
                    className="ripple-btn w-full font-body text-sm tracking-[0.2em] uppercase py-4 transition-all duration-300 mt-2"
                    style={{
                      background: 'transparent',
                      border: '1px solid #C9A84C',
                      color: '#C9A84C',
                    }}
                    onClick={addRipple}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = '#C9A84C';
                      e.currentTarget.style.color = '#080605';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#C9A84C';
                    }}
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
