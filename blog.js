import { motion } from 'framer-motion'
import Layout from '../components/Layout'
import { SectionHeader } from '../components/Cards'

const posts = [
  { emoji: '📚', tag: 'RAG Systems', title: 'Building Production RAG Pipelines That Actually Scale', excerpt: 'Most RAG demos work great on 100 documents. Here is the complete architecture we use for clients managing 10M+ documents in production.', date: 'June 2025', read: '12 min read' },
  { emoji: '💰', tag: 'ROI & Strategy', title: 'How to Calculate AI ROI Before You Build Anything', excerpt: 'The framework our enterprise clients use to justify $500K+ AI investments to their boards — with real numbers and honest assumptions.', date: 'May 2025', read: '8 min read' },
  { emoji: '🤖', tag: 'AI Agents', title: 'Multi-Agent Orchestration: Patterns for Enterprise Reliability', excerpt: 'How to design multi-agent systems that are reliable, observable, and debuggable — not just impressive demos that break in production.', date: 'April 2025', read: '15 min read' },
  { emoji: '🔐', tag: 'Security', title: 'LLM Security for Enterprise: Prompt Injection & Beyond', excerpt: 'The threat landscape for enterprise AI in 2025. What attacks are real, what is overhyped, and the mitigations that actually work.', date: 'March 2025', read: '10 min read' },
  { emoji: '⚡', tag: 'MLOps', title: 'Fine-Tuning vs. RAG: When to Use Each (and When to Combine)', excerpt: 'The definitive guide to choosing between fine-tuning, RAG, and hybrid approaches for enterprise applications. With cost and latency comparisons.', date: 'February 2025', read: '11 min read' },
  { emoji: '📊', tag: 'Case Study', title: 'From 14 Days to 6 Hours: An Insurance AI Case Study', excerpt: 'Full case study: how we rebuilt an insurance claims pipeline with AI and delivered 10x throughput improvement without adding headcount.', date: 'January 2025', read: '14 min read' },
]

export default function Blog() {
  return (
    <Layout title="AI Blog & Insights – RagZAI">
      <section style={{ padding: '5rem 5% 6rem' }}>
        <SectionHeader tag="Insights" title='AI <span class="grad-text">Intelligence</span> Hub' subtitle="Frameworks, case studies, and deep dives from our team of AI practitioners. No fluff — just actionable intelligence." center={false} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.5rem', marginTop: '3.5rem' }}>
          {posts.map((p, i) => (
            <motion.div key={p.title} custom={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
              style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer' }}
              whileHover={{ y: -6, borderColor: 'rgba(249,115,22,0.3)' }}>
              <div style={{ height: '160px', background: 'linear-gradient(135deg,rgba(249,115,22,0.2),rgba(139,92,246,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>{p.emoji}</div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--accent)', marginBottom: '0.7rem' }}>{p.tag}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', fontWeight: 700, marginBottom: '0.6rem', lineHeight: 1.4 }}>{p.title}</h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--text2)', lineHeight: 1.7, marginBottom: '1rem' }}>{p.excerpt}</p>
                <div style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{p.date} · {p.read}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  )
}
