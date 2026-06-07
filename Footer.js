import Link from 'next/link'

const footerLinks = {
  Services: [
    { label: 'AI Consulting', href: '/services' },
    { label: 'Custom AI Solutions', href: '/services' },
    { label: 'Automation', href: '/services' },
    { label: 'GenAI Apps', href: '/services' },
    { label: 'Data & ML', href: '/services' },
  ],
  Products: [
    { label: 'RagSearch', href: '/products' },
    { label: 'CopilotOS', href: '/products' },
    { label: 'AutoFlow AI', href: '/products' },
    { label: 'DataSense ML', href: '/products' },
    { label: 'LeadAI CRM', href: '/products' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/contact' },
    { label: 'Press Kit', href: '/contact' },
    { label: 'Contact', href: '/contact' },
  ],
}

const socials = ['𝕏', 'in', '🐙', '▶']

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border2)', padding: '4rem 5% 2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem', flexWrap: 'wrap' }} className="footer-top">
        {/* Brand */}
        <div>
          <Link href="/" style={{ textDecoration: 'none', display: 'block', marginBottom: '1rem' }}>
            <span className="grad-text" style={{
              fontFamily: 'Syne, sans-serif', fontSize: '1.3rem', fontWeight: 800,
              display: 'inline-block'
            }}>RagZAI</span>
          </Link>
          <p style={{ fontSize: '0.85rem', color: 'var(--text3)', lineHeight: 1.8, maxWidth: '280px', marginBottom: '1.5rem' }}>
            The AI transformation partner for enterprises and high-growth startups. From strategy to production — we build AI that drives real ROI.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {socials.map((s, i) => (
              <div key={i} style={{
                width: '36px', height: '36px', borderRadius: '8px',
                background: 'var(--surface2)', border: '1px solid var(--border2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.9rem', color: 'var(--text3)', cursor: 'pointer', transition: 'all 0.2s',
              }}>{s}</div>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 style={{
              fontFamily: 'Syne, sans-serif', fontSize: '0.8rem', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '1.5px',
              color: 'var(--text3)', marginBottom: '1.2rem',
            }}>{title}</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} style={{ fontSize: '0.85rem', color: 'var(--text3)', textDecoration: 'none', transition: 'color 0.2s' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div style={{
        borderTop: '1px solid var(--border2)', paddingTop: '2rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
      }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>© 2025 RagZAI Inc. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {['SOC2 Certified', 'GDPR Ready', 'ISO 27001'].map(b => (
            <span key={b} style={{
              fontSize: '0.75rem', color: 'var(--text3)',
              background: 'var(--surface2)', border: '1px solid var(--border2)',
              padding: '4px 12px', borderRadius: '100px',
            }}>{b}</span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .footer-top { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-top { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
