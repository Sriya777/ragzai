import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="RagZAI delivers cutting-edge AI services, custom solutions, and GenAI products that drive measurable ROI for enterprises and startups." />
        <meta name="keywords" content="AI consulting, GenAI, RAG, machine learning, automation, enterprise AI, custom AI solutions" />
        <meta property="og:title" content="RagZAI – Transform Your Business with AI" />
        <meta property="og:description" content="Enterprise AI services, GenAI products, and intelligent automation that delivers measurable ROI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ragzai.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="RagZAI – Transform Your Business with AI" />
        <meta name="twitter:description" content="Enterprise AI services and GenAI products that drive real results." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
