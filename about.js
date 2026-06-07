import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { SectionHeader } from '../components/Cards'

const values = [
  { icon: '🎯', title: 'Our Mission', text: 'To make world-class AI accessible, practical, and measurably valuable for every enterprise and startup. We bridge the gap between AI research and real-world business impact.' },
  { icon: '🔭', title: 'Our Vision', text: 'A world where every business operates with AI as its backbone — where decisions are faster, processes are smarter, and human potential is amplified by intelligent machines.' },
  { icon: '⚡', title: 'Our Approach', text: 'We embed with your team, understand your business from the inside, and build AI that fits your reality — not generic demos. Outcomes first, technology second.' },
]

const whyUs = [
  { icon: '🚀', title: 'Outcome-Driven', text: 'We define success with clear KPIs before writing a line of code. No engagement ends until metrics are hit.' },
  { icon: '🧠', title: 'Deep Technical Expertise', text: 'PhD-level AI researchers, senior ML engineers, and enterprise architects — all on your project.' },
  { icon: '⏱️', title: 'Speed to Production', text: 'Our battle-tested frameworks cut time-to-deployment by 60%. Most clients see working pilots in under 4 weeks.' },
  { icon: '🔒', title: 'Enterprise Security', text: 'SOC2 Type II certified. GDPR, HIPAA, and PCI-DSS ready. Your data never leaves your control.' },
  { icon: '📈', title: 'Proven Scale', text: "We've deployed AI systems handling billions of transactions, millions of documents, and hundreds of thousands of daily users." },
  { icon: '🤝', title: 'True Partnership', text: "We don't hand off and disappear. We stay engaged, iterate, and ensure long-term performance of every system we build." },
]

export default function About() {
  return (
    <Layout title="About RagZAI – Our Story and Mission">
      <section style={{ padding: '5rem 5% 6rem' }}>
        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(135deg,rgba(249,115,22,0.08),rgba(139,92,246,0.05))',
            border: '1px solid var(--border)', borderRadius: '24px', padding: '4rem',
            position: 'relative', overflow: 'hidden', marginBottom: '3rem',
          }}
        >
          <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle,rgba(249,115,22,0.15),transparent)', borderRadius: '50%', pointerEvents: 'none' }} />
          <span className="section-tag">Our Story</span>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, margin: '1rem 0' }}>
            We Believe AI Should Be <span className="grad-text">Accessible to Every Business</span>
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: '1.05rem', maxWidth: '680px', lineHeight: 1.75, fontWeight: 300 }}>
            RagZAI was founded with a singular belief: the transformative power of AI shouldn't be reserved for tech giants. We exist to democratize intelligent technology for every ambitious company.
          </p>
        </motion.div>

        {/* Mission / Vision / Approach */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {values.map((v, i) => (
            <motion.div key={v.title} custom={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '16px', padding: '2rem' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{v.icon}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{v.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.7 }}>{v.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Founder card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '20px', padding: '2.5rem', display: 'flex', gap: '2rem', alignItems: 'flex-start', marginBottom: '4rem', flexWrap: 'wrap' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg,#f97316,#8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 800, color: '#fff',
          }}>RZ</div>
          <div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text2)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '1rem' }}>
              "I started RagZAI after seeing too many companies fail at AI — not because the technology wasn't ready, but because the implementation wasn't grounded in real business outcomes. We built RagZAI to change that. Every engagement starts with one question: what result do you need? Then we work backwards from there. AI is the enabler, not the goal."
            </p>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Founder & CEO, RagZAI</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>Former ML Lead at Fortune 50 · 12+ years in applied AI</div>
          </div>
        </motion.div>

        {/* Why RagZAI */}
        <SectionHeader tag="Why RagZAI" title='Six Reasons Enterprises <span class="grad-text">Choose Us</span>' subtitle="We're not another AI vendor — we're your transformation partner. Here's what makes us different." center={false} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', marginTop: '2rem' }}>
          {whyUs.map((w, i) => (
            <motion.div key={w.title} custom={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '16px', padding: '2rem' }}
              whileHover={{ borderColor: 'rgba(249,115,22,0.3)', y: -4 }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{w.icon}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{w.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.7 }}>{w.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  )
}
