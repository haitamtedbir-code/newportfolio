import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import FaceMesh from './FaceMesh'
import Socials from './Socials'
import { ArrowRight, Sparkle } from 'lucide-react'
import { goTo } from '../lib/scroll'
import { EASE_EXPO, Magnetic } from '../lib/motion'

function Line({ children, delay, className = '' }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '115%', rotate: 2 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 1.15, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const domains = [
  ['01', 'Intelligence artificielle & santé', 'projet-0'],
  ['02', 'Portails hospitaliers & web', 'projet-1'],
  ['03', 'Data science & systèmes logiques', 'projet-2'],
  ['04', 'Produits digitaux & UX', 'projet-3'],
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const fade = useTransform(scrollYProgress, [0, 0.72], [1, 0])

  // Parallaxe souris + lentille
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  const sxp = useSpring(nx, { stiffness: 55, damping: 20 })
  const syp = useSpring(ny, { stiffness: 55, damping: 20 })
  const imgX = useTransform(sxp, [-0.5, 0.5], [36, -36])
  const imgYm = useTransform(syp, [-0.5, 0.5], [22, -22])
  const titleX = useTransform(sxp, [-0.5, 0.5], [-16, 16])
  const lx = useMotionValue(-200)
  const ly = useMotionValue(-200)
  const lsx = useSpring(lx, { stiffness: 200, damping: 24, mass: 0.45 })
  const lsy = useSpring(ly, { stiffness: 200, damping: 24, mass: 0.45 })
  const [inside, setInside] = useState(false)
  const [li, setLi] = useState(0)
  const labels = ['Déplacer', 'Explorer', 'Découvrir']

  useEffect(() => {
    const t = setInterval(() => setLi((i) => (i + 1) % labels.length), 1800)
    return () => clearInterval(t)
  }, [])

  const onMove = (e) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    nx.set((e.clientX - r.left) / r.width - 0.5)
    ny.set((e.clientY - r.top) / r.height - 0.5)
    lx.set(e.clientX - r.left)
    ly.set(e.clientY - r.top)
  }

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setInside(true)}
      onMouseLeave={() => { setInside(false); nx.set(0); ny.set(0) }}
      className="relative min-h-[100svh] overflow-hidden bg-ink text-white"
    >
      {/* Portrait + maillage */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-y-0 right-0 w-full md:w-[72%]">
        <motion.div style={{ x: imgX, y: imgYm }} className="absolute -inset-10">
          <motion.img
            src="/assets/portrait-hero.png"
            alt="Haitam Tedbir"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.9, delay: 0.45, ease: EASE_EXPO }}
            className="h-full w-full object-cover object-[55%_16%] [filter:grayscale(.65)_sepia(.3)_contrast(1.25)_brightness(.7)]"
            style={{
              WebkitMaskImage: 'linear-gradient(to left, #000 45%, transparent 98%), linear-gradient(to top, transparent 0%, #000 38%)',
              WebkitMaskComposite: 'source-in',
              maskImage: 'linear-gradient(to left, #000 45%, transparent 98%), linear-gradient(to top, transparent 0%, #000 38%)',
              maskComposite: 'intersect',
            }}
          />
          <motion.div
            animate={{ opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 mix-blend-screen"
            style={{ background: 'radial-gradient(ellipse at 95% 35%, rgba(232,98,44,.58), transparent 62%)' }}
          />
          <FaceMesh />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />

      <div className="relative z-10 flex min-h-[100svh] flex-col px-5 pb-28 pt-20 md:px-10 md:pb-28">
        {/* Barre haute : carte MediNOTE */}
        <div className="md:flex md:justify-end">
          <Magnetic strength={0.18}>
            <motion.a
              href="https://medinoteai.netlify.app/"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.95, duration: 1, ease: EASE_EXPO }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group hidden w-[19rem] items-center gap-4 bg-white p-1.5 pr-5 text-ink shadow-xl md:flex"
            >
              <div className="h-[4.5rem] w-24 overflow-hidden">
                <img
                  src="/assets/medinote/workspace.jpg"
                  alt="Aperçu de MediNOTE AI"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <span className="text-[15px] font-medium leading-snug">Tester MediNOTE AI en direct</span>
            </motion.a>
          </Magnetic>
        </div>

        {/* Titre */}
        <motion.h1
          style={{ y: titleY, x: titleX, opacity: fade }}
          className="cond my-auto pt-8 font-display text-[clamp(4.2rem,min(13.5vw,16vh),13rem)] font-extrabold leading-[0.8] tracking-[-0.01em]"
        >
          <Line delay={0.65}><span className="text-white">Data,</span></Line>
          <Line delay={0.78}><span className="grad-text">Code</span></Line>
          <Line delay={0.92} className="md:pl-[0.38em]">
            <motion.span
              animate={{ opacity: [1, 0.75, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="mr-[0.05em] inline-block text-accent"
            >
              &
            </motion.span>
            <span className="grad-text">Santé IA</span>
          </Line>
        </motion.h1>

        {/* Bas */}
        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.9, ease: EASE_EXPO }}
            className="max-w-sm"
          >
            <p className="text-[15px] font-medium leading-snug text-white/90">
              <motion.span
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="mr-3 inline-block align-middle"
              >
                <Sparkle className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
              </motion.span>
              J’aide les équipes santé et tech à transformer la donnée en outils fiables : plateformes cliniques, IA appliquée et interfaces précises.
            </p>
            <Socials className="mt-5 md:hidden" />
            <p className="mt-5 text-xs text-white/45">© 2026 Haitam Tedbir</p>
          </motion.div>

          <div className="md:text-right">
            <ul className="mb-6 space-y-2">
              {domains.map(([n, label, id], i) => (
                <motion.li
                  key={n}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.09, duration: 0.85, ease: EASE_EXPO }}
                >
                  <motion.button
                    whileHover={{ x: -6 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    onClick={() => goTo(id)}
                    className="group inline-flex items-baseline gap-3 font-display text-[clamp(1.2rem,1.8vw,1.9rem)] font-medium leading-none text-white/85 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-sm text-accent transition-transform duration-300 group-hover:scale-110">({n})</span>
                    <span className="relative">
                      {label}
                      <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                    </span>
                  </motion.button>
                </motion.li>
              ))}
            </ul>
            <Magnetic strength={0.22}>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.55, duration: 0.85, ease: EASE_EXPO }}
                whileTap={{ scale: 0.96 }}
                onClick={() => goTo('contact')}
                className="group inline-flex items-stretch bg-white text-ink shadow-xl"
              >
                <span className="px-5 py-3.5 text-sm font-semibold">Démarrer un échange</span>
                <span className="grid w-12 place-items-center bg-accent text-white transition-colors duration-300 group-hover:bg-ink">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                </span>
              </motion.button>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Lentille qui suit la souris */}
      <motion.div
        aria-hidden="true"
        style={{ x: lsx, y: lsy, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: inside ? 1 : 0, scale: inside ? 1 : 0.6 }}
        transition={{ duration: 0.35, ease: EASE_EXPO }}
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-36 w-36 place-items-center rounded-full border border-white/30 bg-white/[0.04] shadow-[0_0_45px_rgba(232,98,44,.22)] backdrop-blur-[1px] md:grid"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={li}
            initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
            animate={{ opacity: 0.9, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
            transition={{ duration: 0.25 }}
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-white"
          >
            {labels[li]}
          </motion.span>
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
