import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { ServiceCard, SectionHeader } from '../components/Cards'
import Link from 'next/link'

const services = [
  {
    num: '01', title: 'AI Strategy & Consulting',
    desc: 'Map your AI roadmap with expert guidance. We identify the highest-ROI use cases, build your data strategy, and create an implementation blueprint tailored to your industry.',
    features: ['AI readiness assessment', 'Use case prioritization & ROI modeling', 'Technology stack selection', 'Change management & enablement', 'Vendor evaluation & integration planning'],
  },
  {
    num: '02', title: 'Custom AI Solutions',
    desc: 'Purpose-built AI systems engineered for your exact problem. From intelligent document processing to computer vision and multi-modal AI — we build it from scratch or on top of leading models.',
    features: ['Custom model training & fine-tuning', 'RAG system architecture', 'Multi-agent orchestration', 'API integration & deployment', 'Performance monitoring & iteration'],
  },
  {
    num: '03', title: 'Intelligent Automation',
    desc: 'Replace manual, high-volume workflows with AI-driven automation that works 24/7 with enterprise accuracy. Automate document intake, data extraction, approvals, and reporting.',
    features: ['Intelligent document processing (IDP)', 'AI workflow orchestration', 'RPA + AI integration', 'Automated quality assurance', 'Process mining & optimization'],
  },
  {
    num: '04', title: 'GenAI Applications',
    desc: 'Deploy production-grade chatbots, copilots, and AI assistants that understand your business context. Built on GPT-4, Claude, Gemini, or open-source models — your choice.',
    features: ['Enterprise chatbot development', 'Internal knowledge copilots', 'Customer-facing AI agents', 'Voice AI & multimodal agents', 'LLM prompt engineering & optimization'],
  },
  {
    num: '05', title: 'Data & ML Engineering',
    desc: 'Your AI is only as good as your data. We build robust data pipelines, feature stores, and ML platforms that power reliable, scalable machine learning in production.',
    features: ['Data pipeline & ETL engineering', 'ML model development & validation', 'MLOps & model lifecycle management', 'Real-time inference infrastructure', 'Data quality & governance frameworks'],
  },
  {
    num: '06', title: 'AI Security & Compliance',
    desc: 'Deploy AI responsibly with enterprise-grade security, bias detection, and regulatory compliance. We ensure your AI systems meet SOC2, GDPR, HIPAA, and industry-specific requirements.',
    features: ['AI security architecture review', 'Responsible AI & bias auditing', 'On-premise & VPC deployments', 'Data privacy & anonymization', 'Regulatory compliance mapping'],
  },
]

export default function Services() {
  return (
    <Layout title="AI Services – RagZAI">
      <section style={{ padding: '5rem 5% 6rem' }}>
        <SectionHeader
          tag="What We Do"
          title='AI Services Built for <span class="grad-text">Enterprise Scale</span>'
          subtitle="End-to-end AI capabilities from strategy through deployment. We become your dedicated AI team."
          center={false}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: '1.5rem', marginTop: '3.5rem' }}>
          {services.map((s, i) => <ServiceCard key={s.num} {...s} index={i} />)}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{
        background: 'linear-gradient(135deg,rgba(249,115,22,0.08),rgba(139,92,246,0.05))',
        borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
        padding: '6rem 5%', textAlign: 'center',
      }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '1rem' }}>
            Ready to Build Your <span className="grad-text">AI Advantage?</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.75 }}>
            Book a free 30-minute strategy session with our AI experts. No commitment, just clarity.
          </p>
          <Link href="/contact" className="btn-primary">Schedule Free Consultation →</Link>
        </motion.div>
      </section>
    </Layout>
  )
}
