import Layout from '../components/Layout'
import { ProductCard, SectionHeader } from '../components/Cards'

const products = [
  {
    accent: 'linear-gradient(135deg,#f97316,#8b5cf6)',
    emoji: '🔍', name: 'RagSearch Enterprise',
    desc: 'Drop-in RAG-powered search for your entire knowledge base. Index terabytes of documents and return accurate, cited answers in milliseconds.',
    features: ['Ingest PDF, DOCX, HTML, SQL, APIs', 'Semantic + keyword hybrid search', 'Citation tracking & source transparency', 'Multi-tenant support', 'SOC2 compliant'],
    price: '$499', priceLabel: '/mo',
  },
  {
    accent: 'linear-gradient(135deg,#06d6a0,#f97316)',
    emoji: '💬', name: 'CopilotOS',
    desc: 'White-label AI copilot infrastructure. Embed a custom AI assistant in your SaaS product in under a day. Your branding, your data, your users.',
    features: ['React + API SDK for fast integration', 'Context-aware memory management', 'Function calling & tool use', 'Model agnostic (GPT-4, Claude, Gemini)', 'Usage analytics dashboard'],
    price: '$799', priceLabel: '/mo',
  },
  {
    accent: 'linear-gradient(135deg,#8b5cf6,#ec4899)',
    emoji: '⚡', name: 'AutoFlow AI',
    desc: 'Visual AI workflow builder for non-technical teams. Drag, drop, and automate any business process with AI agents — no code required.',
    features: ['Visual drag-and-drop workflow editor', '200+ pre-built AI action blocks', 'Native integrations (Slack, HubSpot, Salesforce)', 'Human-in-the-loop approval gates', 'Audit logs & version control'],
    price: '$999', priceLabel: '/mo',
  },
  {
    accent: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    emoji: '📊', name: 'DataSense ML',
    desc: 'AutoML platform that builds, validates, and deploys predictive models from your data without a data science team. Get from CSV to production ML in hours.',
    features: ['Automated feature engineering', 'Model comparison & selection', 'One-click deployment to REST API', 'Real-time retraining triggers', 'Explainability & drift monitoring'],
    price: '$1,299', priceLabel: '/mo',
  },
  {
    accent: 'linear-gradient(135deg,#06d6a0,#f97316)',
    emoji: '🎯', name: 'LeadAI CRM',
    desc: 'AI-native CRM layer that scores leads, predicts churn, and drafts personalized outreach — integrates with Salesforce, HubSpot, and Pipedrive in minutes.',
    features: ['Predictive lead scoring & routing', 'Churn prediction with 30-day alert', 'GPT-powered email & proposal drafting', 'Pipeline health AI insights', 'Seamless CRM sync'],
    price: '$599', priceLabel: '/mo',
  },
  {
    accent: 'linear-gradient(135deg,#06d6a0,#8b5cf6)',
    emoji: '🔐', name: 'TrustGuard AI',
    desc: 'Real-time AI fraud detection and risk scoring for financial transactions. Sub-10ms decisions with 99.7% accuracy — deployed on your infrastructure.',
    features: ['Real-time transaction scoring', 'Adaptive fraud pattern learning', 'GDPR & PCI-DSS compliant', 'Custom risk thresholds & rules', 'False positive tuning dashboard'],
    price: 'Custom', priceLabel: '',
  },
]

export default function Products() {
  return (
    <Layout title="AI Products – RagZAI">
      <section style={{ padding: '5rem 5% 6rem' }}>
        <SectionHeader
          tag="AI Products"
          title='Deploy AI in <span class="grad-text">Days, Not Months</span>'
          subtitle="Pre-built, production-ready AI products you can customize and deploy instantly. Built on the same infrastructure we use for enterprise clients."
          center={false}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '1.5rem', marginTop: '3.5rem' }}>
          {products.map((p, i) => <ProductCard key={p.name} {...p} index={i} />)}
        </div>
      </section>
    </Layout>
  )
}
