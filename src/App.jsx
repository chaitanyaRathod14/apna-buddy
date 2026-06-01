import { useState, useCallback } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Community from './components/Community'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const [loading, setLoading] = useState(true)

  const handleLoaderDone = useCallback(() => {
    setLoading(false)
  }, [])

  useReveal()

  return (
    <>
      {loading && <Loader onDone={handleLoaderDone} />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Community />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
