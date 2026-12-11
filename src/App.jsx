import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Stripes from './components/Stripes'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Statement from './components/Statement'
import Process from './components/Process'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { EASE_SHARP } from './lib/motion'

function IntroCurtain({ onDone }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.95, delay: 0.55, ease: EASE_SHARP }}
      onAnimationComplete={onDone}
      className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-ink text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
        animate={{ opacity: [0, 1, 1, 0], y: [16, 0, 0, -12], filter: ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(6px)'] }}
        transition={{ duration: 0.85, times: [0, 0.3, 0.75, 1], ease: 'easeOut' }}
        className="flex items-baseline gap-1 font-display text-4xl font-extrabold tracking-tight md:text-5xl"
      >
        <span>tedbir</span>
        <span className="text-accent">.</span>
      </motion.div>
    </motion.div>
  )
}

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[150] h-[3px] origin-left bg-accent" />
}

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroDone(true)
      return
    }
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 })
    window.__lenis = lenis
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete window.__lenis }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!introDone && <IntroCurtain onDone={() => setIntroDone(true)} />}
      </AnimatePresence>
      <ScrollBar />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Stripes />
        <Statement />
        <Experience />
        <Projects />
        <Skills />
        <Process />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
