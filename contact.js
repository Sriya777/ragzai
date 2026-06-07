import { useState } from 'react'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { SectionHeader } from '../components/Cards'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', company: '', size: '', message: '' })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <Layout title="Contact RagZAI – Schedule a Consultation">
      <section style={{ padding: '5rem 5% 6rem' }}>
        <SectionHeader tag="Get in Touch" title={'Let\'s Build Your <span class="grad-text">AI Future</span>'} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '3rem', alignItems: 'start', marginTop: '3rem' }} className="contact-grid">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Start the Conversation</h3>
            <p style={{ color: 'var(--text2)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Whether you are exploring AI for the first time or scaling an existing program, our experts are ready to map out your path to measurable results. Average response time: under 4 hours.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              {[
                { icon: '📧', text: 'hello@ragzai.com' },
                { icon: '📞', text: '+1 (800) RAG-ZAAI' },
                { icon: '📅', text: 'Schedule via Calendly (link on confirm)' },
                { icon: '🌐', text: 'ragzai.com' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: 'var(--text2)' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(249,115,22,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{icon}</div>
                  {text}
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '14px', padding: '1.5rem' }}>
              <div style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.95rem' }}>🎁 Free AI Strategy Session</div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text2)', lineHeight: 1.7 }}>Book a 30-minute call with one of our AI architects. We will audit your top use case and give you a free implementation roadmap — no strings attached.</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '20px', padding: '2.5rem' }}>
            <form onSubmit={submit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                {[['firstName', 'First Name', 'Jane'], ['lastName', 'Last Name', 'Smith']].map(([name, label, ph]) => (
                  <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
                    <input name={name} value={form[name]} onChange={handle} placeholder={ph} className="form-input" required />
                  </div>
                ))}
              </div>
              {[
                { name: 'email', label: 'Work Email', ph: 'jane@company.com', type: 'email' },
                { name: 'company', label: 'Company', ph: 'Acme Corp', type: 'text' },
              ].map(({ name, label, ph, type }) => (
                <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
                  <input name={name} type={type} value={form[name]} onChange={handle} placeholder={ph} className="form-input" required />
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Company Size</label>
                <select name="size" value={form.size} onChange={handle} className="form-input">
                  <option value="">Select size...</option>
                  {['1–10 employees','11–50 employees','51–200 employees','201–1000 employees','1000+ employees'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>What are you looking to build?</label>
                <textarea name="message" value={form.message} onChange={handle} rows={4} placeholder="Tell us about your use case, challenges, or goals. The more context, the better we can prepare for our first call." className="form-input" style={{ resize: 'none' }} required />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', textAlign: 'center', padding: '15px', fontSize: '1rem' }}>
                {submitted ? '✓ Message Sent! We\'ll be in touch shortly.' : '📅 Schedule a Consultation →'}
              </button>
              <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text3)', marginTop: '1rem' }}>No commitment. No spam. Just a real conversation about your AI goals.</p>
            </form>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  )
}
