import Head from 'next/head'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children, title = 'RagZAI – Transform Your Business with AI' }) {
  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>
      <Navbar />
      <main style={{ paddingTop: '68px', minHeight: '100vh' }}>
        {children}
      </main>
      <Footer />
    </>
  )
}
