import { useState } from 'react'
import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { UseCaseCard, TestimonialCard, PricingCard, SectionHeader } from '../components/Cards'
import Link from 'next/link'

const useCases = [
  { icon: '🤖', title: 'Intelligent Automation', desc: 'Eliminate repetitive workflows with AI agents that work 24/7. Automate document processing, approvals, and reporting at scale.', metric: '↓ 80% operational costs' },
  { icon: '💬', title: 'GenAI Copilots', desc: 'Deploy custom LLM-powered assistants embedded in your product. Serve customers, support employees, and close deals faster.', metric: '↑ 3× customer satisfaction' },
  { icon: '📊', title: 'Predictive Intelligence', desc: 'Forecast demand, detect anomalies, and identify opportunities before competitors. ML models trained on your proprietary data.', metric: '↑ 40% forecast accuracy' },
  { icon: '🔍', title: 'AI-Powered Search & RAG', desc: 'Build enterprise knowledge bases with Retrieval-Augmented Generation. Get instant, accurate answers from any document corpus.', metric: '↑ 90% query resolution' },
  { icon: '⚡', title: 'Real-Time Decision Engines', desc: 'Sub-millisecond AI inference for fraud detection, dynamic pricing, and personalization at enterprise scale.', metric: '↓ 95% decision latency' },
  { icon: '🔐', title: 'Secure AI Infrastructure', desc: 'Deploy AI within your cloud or on-premise environment. SOC2-compliant, GDPR-ready, and enterprise security built-in.', metric: '100% data sovereignty' },
]

const testimonials = [
  { quote: "RagZAI reduced our claims processing time from 14 days to under 6 hours. The ROI was visible within the first quarter. Absolutely transformational.", name: 'Michael Kane', role: 'CTO, FinanceCore Insurance', initials: 'MK', gradient: 'linear-gradient(135deg,#f97316,#8b5cf6)' },
  { quote: "Their RAG-based knowledge assistant replaced an entire support tier. We scaled from 10K to 500K monthly queries with zero additional headcount.", name: 'Sophia Reyes', role: 'VP Engineering, TechNova', initials: 'SR', gradient: 'linear-gradient(135deg,#06d6a0,#f97316)' },
  { quote: "We launched our AI-powered product in 8 weeks with RagZAI. The team's depth in GenAI is unmatched. They're not consultants — they're true partners.", name: 'Aisha Lowe', role: 'CEO, HealthAxis', initials: 'AL', gradient: 'linear-gradient(135deg,#ec4899,#8b5cf6)' },
]

const pricingPlans = [
  {
    tier: 'Starter', amount: '$2,500', period: '/ month',
    features: ['1 AI use case implementation', 'RAG pipeline setup', 'Up to 50K API calls/mo', 'Dedicated onboarding', 'Email support'],
    ctaLabel: 'Get Started', featured: false,
  },
  {
    tier: 'Growth', amount: '$8,500', period: '/ month',
    features: ['3 AI use cases', 'Custom model fine-tuning', 'Up to 500K API calls/mo', 'Dedicated AI engineer', 'Slack + priority support', 'Monthly strategy reviews'],
    ctaLabel: 'Start Free Trial', featured: true,
  },
  {
    tier: 'Enterprise', amount: 'Custom', period: 'tailored to you',
    features: ['Unlimited AI use cases', 'On-premise deployment', 'Unlimited API calls', 'Dedicated pod (3+ engineers)', '24/7 SLA support', 'Custom SLAs & contracts'],
    ctaLabel: 'Contact Sales', featured: false,
  },
]

const faqs = [
  { q: 'How quickly can we see results from AI implementation?', a: 'Most clients see working prototypes within 2–4 weeks and production systems within 6–12 weeks. ROI typically becomes measurable within the first quarter of deployment.' },
  { q: 'Do we need to share our sensitive data with you?', a: 'Never. We deploy within your cloud environment (AWS, Azure, GCP) or on-premise infrastructure. Your data stays in your control at all times. We are SOC2 Type II certified.' },
  { q: 'Which AI models do you work with?', a: "We're model-agnostic. We work with GPT-4, Claude, Gemini, Llama, Mistral, and domain-specific open-source models. We select the best model for your specific use case, latency, and cost requirements." },
  { q: 'What is the difference between RAG and fine-tuning?', a: 'RAG (Retrieval-Augmented Generation) grounds AI answers in your live documents without retraining. Fine-tuning permanently bakes knowledge into a model. We help you choose — or combine both — based on your use case.' },
  { q: 'Do you offer ongoing support after deployment?', a: 'Yes. All plans include post-deployment support. Growth and Enterprise plans include dedicated engineers who monitor performance, retrain models, and iterate as your needs evolve.' },
  { q: 'Can you integrate with our existing software stack?', a: 'Absolutely. We have pre-built connectors for Salesforce, HubSpot, SAP, Workday, Slack, Jira, Snowflake, and 200+ other tools. Custom integrations are included in all plans.' },
]

const logos = ['FinanceCore', 'HealthAxis', 'TechNova', 'RetailSync', 'LogiPath', 'DataBridge', 'CloudVault']

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <Layout title="RagZAI – Transform Your Business with AI">
      {/* HERO */}
      <div style={{ position: 'relative', minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center', padding: '4rem 5%', overflow: 'hidden' }}>
        {/* Background */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div className="grid-bg" style={{ position: 'absolute', inset: 0 }} />
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        <div style={{ position: 'relative', maxWidth: '750px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Now serving 200+ enterprises worldwide
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2.8rem,6vw,5rem)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '1.5rem' }}
          >
            Transform Your<br />Business with<br /><span className="grad-text">Intelligent AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: '1.15rem', color: 'var(--text2)', maxWidth: '560px', marginBottom: '2.5rem', lineHeight: 1.75, fontWeight: 300 }}
          >
            RagZAI delivers enterprise-grade AI solutions that automate operations, accelerate decisions, and unlock exponential growth. From GenAI applications to end-to-end ML pipelines.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
            <Link href="/contact" className="btn-primary">Get Started →</Link>
            <Link href="/contact" className="btn-outline">📅 Book a Demo</Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
            style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            {[['10×', 'Average ROI Delivered'], ['200+', 'Enterprise Clients'], ['98%', 'Client Retention Rate'], ['$2B+', 'Value Generated']].map(([num, label]) => (
              <div key={label}>
                <div className="grad-text" style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, display: 'inline-block' }}>{num}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text3)', marginTop: '2px' }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* LOGOS */}
      <div style={{ padding: '3rem 5%', borderTop: '1px solid var(--border2)', borderBottom: '1px solid var(--border2)' }}>
        <p style={{ textAlign: 'center', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text3)', marginBottom: '2rem' }}>Trusted by industry leaders</p>
        <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
          {logos.map(l => (
            <span key={l} style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text3)', opacity: 0.5, letterSpacing: '-0.5px' }}>{l}</span>
          ))}
        </div>
      </div>

      {/* USE CASES */}
      <section style={{ padding: '6rem 5%' }}>
        <SectionHeader tag="AI in Action" title='Built for <span class="grad-text">Real Results</span>' subtitle="From Fortune 500 enterprises to hyper-growth startups, RagZAI drives measurable outcomes across every industry." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', marginTop: '3.5rem' }}>
          {useCases.map((uc, i) => <UseCaseCard key={uc.title} {...uc} index={i} />)}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: 'var(--bg2)', padding: '6rem 5%' }}>
        <SectionHeader tag="Client Stories" title='Trusted by <span class="grad-text2">Innovators</span>' subtitle="Real results from real companies who chose RagZAI to lead their AI transformation." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem', marginTop: '3.5rem' }}>
          {testimonials.map((t, i) => <TestimonialCard key={t.name} {...t} index={i} />)}
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding: '6rem 5%' }}>
        <SectionHeader tag="Pricing" title='Simple, <span class="grad-text">Transparent</span> Pricing' subtitle="Choose the plan that matches your ambition. Scale as you grow with no hidden fees." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', marginTop: '3.5rem', maxWidth: '1000px', margin: '3.5rem auto 0' }}>
          {pricingPlans.map((p, i) => <PricingCard key={p.tier} {...p} index={i} />)}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: 'var(--bg2)', padding: '6rem 5%' }}>
        <SectionHeader tag="FAQ" title='Frequently Asked <span class="grad-text">Questions</span>' />
        <div style={{ maxWidth: '800px', margin: '3.5rem auto 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((f, i) => (
            <div key={i} onClick={() => setOpenFaq(openFaq === i ? null : i)}
              style={{ background: 'var(--surface)', border: `1px solid ${openFaq === i ? 'rgba(249,115,22,0.3)' : 'var(--border2)'}`, borderRadius: '14px', overflow: 'hidden', cursor: 'pointer', transition: 'border-color 0.2s' }}>
              <div style={{ padding: '1.25rem 1.5rem', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', fontSize: '0.95rem' }}>
                {f.q}
                <span style={{ color: 'var(--accent)', fontSize: '1.1rem', transition: 'transform 0.3s', transform: openFaq === i ? 'rotate(45deg)' : 'none', flexShrink: 0 }}>+</span>
              </div>
              <div className={`faq-answer ${openFaq === i ? 'open' : ''}`} style={{ padding: openFaq === i ? '0 1.5rem 1.25rem' : '0 1.5rem' }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.75 }}>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}
