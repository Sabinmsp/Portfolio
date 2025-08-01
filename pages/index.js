import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Chatbot from '../components/Chatbot'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Home() {
  useScrollAnimation()

  return (
    <>
      <Head>
        <title>Sabin - Passionate Tech Explorer & Future Software Developer</title>
        <meta name="description" content="IT Student in Australia building AI-powered web apps and creative digital solutions. Currently learning React, Next.js, and AI agents." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-white text-gray-800 antialiased">
        <Header />
        
        <main>
          <Hero />
          <Stats />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
        <Chatbot />
      </div>
    </>
  )
}