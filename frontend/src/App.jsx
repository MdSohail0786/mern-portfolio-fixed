import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import LoadingScreen from './components/ui/LoadingScreen'
import Navbar from './components/ui/Navbar'
import CustomCursor from './components/ui/CustomCursor'
import StarsCanvas from './components/three/StarsCanvas'
import ParticleField from './components/three/ParticleField'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Architecture from './components/sections/Architecture'
import Contact from './components/sections/Contact'
import Footer from './components/ui/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}

      {!loading && (
        <div className="relative min-h-screen bg-[#020408]">
          <div className="scanline" />
          <StarsCanvas />
          <ParticleField />
          <CustomCursor />
          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Architecture />
            <Contact />
          </main>

          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#050d1a',
                color: '#f0f4ff',
                border: '1px solid rgba(0,212,255,0.2)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.8rem',
              },
            }}
          />
        </div>
      )}
    </>
  )
}
