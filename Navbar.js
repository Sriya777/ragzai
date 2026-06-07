import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: '0 5%', height: '68px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(4,6,15,0.97)' : 'rgba(4,6,15,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          transition: 'background 0.3s',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span className="grad-text" style={{
            fontFamily: 'Syne, sans-serif', fontSize: '1.4rem', fontWeight: 800,
            letterSpacing: '-0.5px', cursor: 'pointer', display: 'inline-block'
          }}>
            RagZAI
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none',
              color: router.pathname === href ? '#f0f4ff' : '#9ba8cc',
              transition: 'color 0.2s',
            }}>
              {label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link href="/contact" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.875rem' }}
          className="desktop-cta btn-primary"
        >
          Get Started →
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', flexDirection: 'column', gap: '5px', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          className="hamburger-btn"
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display: 'block', width: '22px', height: '2px', background: '#9ba8cc', borderRadius: '2px', transition: '0.3s' }} />
          ))}
        </button>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: 'fixed', top: '68px', left: 0, right: 0, zIndex: 999,
              background: 'rgba(4,6,15,0.97)', backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              padding: '1.5rem 5%', display: 'flex', flexDirection: 'column', gap: '1rem',
            }}
          >
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setMobileOpen(false)} style={{
                fontSize: '1rem', fontWeight: 500, color: '#9ba8cc', textDecoration: 'none',
                paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
                {label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-primary" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              Get Started →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav, .desktop-cta { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
