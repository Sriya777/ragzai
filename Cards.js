import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

export function UseCaseCard({ icon, title, desc, metric, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      style={{
        background: 'var(--surface)', border: '1px solid var(--border2)',
        borderRadius: '16px', padding: '2rem', position: 'relative',
        overflow: 'hidden', transition: 'border-color 0.3s, transform 0.3s', cursor: 'default',
      }}
      whileHover={{ y: -6, borderColor: 'rgba(249,115,22,0.35)' }}
    >
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: 'rgba(249,115,22,0.15)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1.2rem',
      }}>{icon}</div>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.6rem' }}>{title}</h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.7 }}>{desc}</p>
      <span style={{
        display: 'inline-block', marginTop: '1.2rem', fontSize: '0.8rem', fontWeight: 600,
        color: '#f97316', background: 'rgba(249,115,22,0.1)', padding: '4px 12px', borderRadius: '100px',
      }}>{metric}</span>
    </motion.div>
  )
}

export function TestimonialCard({ quote, name, role, initials, gradient, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      style={{
        background: 'var(--surface)', border: '1px solid var(--border2)',
        borderRadius: '16px', padding: '2rem', transition: 'border-color 0.3s',
      }}
      whileHover={{ borderColor: 'rgba(139,92,246,0.35)' }}
    >
      <div style={{ color: '#f59e0b', fontSize: '0.9rem', letterSpacing: '2px', marginBottom: '1rem' }}>★★★★★</div>
      <p style={{ fontSize: '0.95rem', color: 'var(--text2)', lineHeight: 1.75, fontStyle: 'italic', marginBottom: '1.5rem' }}>
        "{quote}"
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%',
          background: gradient || 'linear-gradient(135deg,#f97316,#8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: '0.85rem', color: '#fff', flexShrink: 0,
        }}>{initials}</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{name}</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text3)' }}>{role}</div>
        </div>
      </div>
    </motion.div>
  )
}

export function ServiceCard({ num, title, desc, features, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="service-card card-base"
      style={{ padding: '2.5rem', borderRadius: '20px' }}
      whileHover={{ y: -6 }}
    >
      <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700, letterSpacing: '2px', marginBottom: '1rem', fontFamily: 'Syne, sans-serif' }}>{num}</div>
      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.8rem' }}>{title}</h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--text2)', lineHeight: 1.75, marginBottom: '1.5rem' }}>{desc}</p>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {features.map((f, i) => (
          <li key={i} style={{ fontSize: '0.85rem', color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--accent)', fontWeight: 600, flexShrink: 0 }}>→</span>{f}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export function ProductCard({ accent, emoji, name, desc, features, price, priceLabel, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      style={{
        background: 'var(--surface)', border: '1px solid var(--border2)',
        borderRadius: '20px', overflow: 'hidden', transition: 'all 0.3s',
      }}
      whileHover={{ y: -6, borderColor: 'rgba(249,115,22,0.3)' }}
    >
      <div style={{ padding: '2rem 2rem 1.5rem' }}>
        <div style={{ width: '100%', height: '4px', background: accent, borderRadius: '100px', marginBottom: '1.5rem' }} />
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{emoji} {name}</h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{desc}</p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {features.map((f, i) => (
            <li key={i} style={{ fontSize: '0.82rem', color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: 'var(--accent3)', fontWeight: 700, flexShrink: 0 }}>✓</span>{f}
            </li>
          ))}
        </ul>
      </div>
      <div style={{
        padding: '1.25rem 2rem', borderTop: '1px solid var(--border2)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.3rem', fontWeight: 800 }}>{price}</span>
          {priceLabel && <span style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>{priceLabel}</span>}
        </div>
        <a href="/contact" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.83rem' }}>Request Demo</a>
      </div>
    </motion.div>
  )
}

export function PricingCard({ tier, amount, period, features, ctaLabel, ctaHref, featured, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      style={{
        background: featured ? 'linear-gradient(135deg,rgba(249,115,22,0.08),rgba(139,92,246,0.05))' : 'var(--surface)',
        border: featured ? '1px solid rgba(249,115,22,0.5)' : '1px solid var(--border2)',
        borderRadius: '20px', padding: '2.5rem', position: 'relative', transition: 'all 0.3s',
      }}
    >
      {featured && (
        <div style={{
          position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg,#f97316,#8b5cf6)', color: '#fff',
          fontSize: '0.75rem', fontWeight: 700, padding: '4px 16px', borderRadius: '100px', whiteSpace: 'nowrap',
        }}>Most Popular</div>
      )}
      <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text3)', marginBottom: '1rem' }}>{tier}</div>
      <div className={featured ? 'grad-text' : ''} style={{
        fontFamily: 'Syne, sans-serif', fontSize: '2.8rem', fontWeight: 800, lineHeight: 1,
        marginBottom: '0.3rem',
        display: featured ? 'inline-block' : 'block'
      }}>{amount}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text3)', marginBottom: '1.5rem' }}>{period}</div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '2rem' }}>
        {features.map((f, i) => (
          <li key={i} style={{ fontSize: '0.88rem', color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: 'var(--accent3)', fontWeight: 700 }}>✓</span>{f}
          </li>
        ))}
      </ul>
      <a href={ctaHref || '/contact'} className={featured ? 'btn-primary' : 'btn-outline'} style={{ display: 'block', textAlign: 'center', padding: '13px' }}>
        {ctaLabel}
      </a>
    </motion.div>
  )
}

export function SectionHeader({ tag, title, subtitle, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ textAlign: center ? 'center' : 'left' }}
    >
      <span className="section-tag">{tag}</span>
      <h2 style={{
        fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem,4vw,3rem)',
        fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '1rem',
      }} dangerouslySetInnerHTML={{ __html: title }} />
      {subtitle && (
        <p style={{
          color: 'var(--text2)', fontSize: '1.05rem', maxWidth: '560px',
          lineHeight: 1.75, fontWeight: 300,
          margin: center ? '0 auto' : '0',
        }}>{subtitle}</p>
      )}
    </motion.div>
  )
}
