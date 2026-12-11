import { useRef } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/*  Section « Des systèmes pensés pour la précision médicale »
    - la photo centrale rétrécit et change au fil du scroll, le texte reste fixe par-dessus
    - des cartes défilent autour à des vitesses différentes et s'assombrissent en sortant
    - à la fin, le texte se découpe en tranches et tout passe au noir */

const un = (id, w = 700) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
const lines = ['Des systèmes', 'pensés pour', 'la précision', 'médicale.']

const centers = [
  { src: '/assets/portrait-hero.png', pos: '58% 22%' },
  { src: '/assets/presentation-haitam.jpg', pos: '70% 40%' },
  { src: '/assets/services/bg.jpg', pos: '50% 50%' },
  { src: '/assets/medinote/poster.jpg', pos: '50% 50%' },
]

const sats = [
  { src: '/assets/decathlon/portrait.jpg', pos: '50% 30%', left: 4, w: 16, ar: 1.35, from: 38, to: -110, m: true },
  { src: '/assets/medinote/consultation.jpg', left: 21, w: 12, ar: 0.62, from: 150, to: -12 },
  { src: '/assets/decathlon/equipe-rayon.jpg', pos: '50% 40%', left: 7, w: 13, ar: 1.25, from: 200, to: 22, m: true },
  { src: '/assets/medinote/workspace.jpg', left: 70, w: 14, ar: 0.62, from: 12, to: -125, m: true },
  { src: '/assets/decathlon/equipe-securite.jpg', pos: '44% 40%', left: 84, w: 12, ar: 0.8, from: 170, to: -28 },
  { src: '/assets/medinote/accueil.jpg', left: 74, w: 17, ar: 0.62, from: 245, to: 42, m: true },
  { src: un('photo-1526256262350-7da7584cf5eb'), left: 31, w: 9, ar: 1.1, from: 270, to: 64 },
  { src: un('photo-1519494026892-80bbd2d6fd0d'), left: 58, w: 10, ar: 1.2, from: 125, to: -92 },
]
const fb = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/assets/presentation-haitam.jpg' }

function Sat({ c, P, i }) {
  const reduce = useReducedMotion()
  const y = useTransform(P, [0, 1], [c.from, c.to])
  const yy = useMotionTemplate`${y}vh`
  const dim = useTransform(y, [-70, -12, 72, 110], [0.85, 0, 0, 0.85])
  // Flottement automatique (indépendant du scroll) : amplitude, durée et phase différentes pour chaque carte
  const amp = 7 + (i % 4) * 2.5 // en vh : le mouvement vertical suit la hauteur de l'écran
  const dur = 4 + (i % 3) * 1.2
  const dir = i % 2 === 0 ? 1 : -1
  return (
    <motion.div
      aria-hidden="true"
      style={{ y: yy, left: `${c.left}%`, width: `clamp(72px, ${c.w}vw, 420px)`, aspectRatio: `${1 / c.ar}` }}
      className={`absolute top-0 ${c.m ? '' : 'hidden md:block'}`}
    >
      <motion.div
        animate={reduce ? undefined : { y: ['0vh', `${-amp * dir}vh`, '0vh', `${amp * dir}vh`, '0vh'], rotate: [0, 0.7 * dir, 0, -0.7 * dir, 0] }}
        transition={{ duration: dur, ease: 'easeInOut', repeat: Infinity, delay: -i * 0.9 }}
        className="absolute inset-0 overflow-hidden rounded-[3px]"
      >
        <img src={c.src} alt="" loading="lazy" draggable={false} onError={fb} style={{ objectPosition: c.pos ?? '50% 50%' }} className="h-full w-full object-cover" />
        <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-ink" />
      </motion.div>
    </motion.div>
  )
}

function CenterImg({ c, i, n, P }) {
  const s = i / n, e = (i + 1) / n, ov = 0.05
  const op = useTransform(P, i === 0 ? [-2, -1, e - ov, e] : i === n - 1 ? [s - ov, s, 3, 4] : [s - ov, s, e - ov, e], [0, 1, 1, 0].map((v, k) => (i === 0 && k < 2) ? 1 : (i === n - 1 && k > 1) ? 1 : v))
  const zoom = useTransform(P, [s, e], [1.12, 1])
  return (
    <motion.img src={c.src} alt="" draggable={false} onError={fb}
      style={{ opacity: op, scale: zoom, objectPosition: c.pos }}
      className="absolute inset-0 h-full w-full object-cover" />
  )
}

export default function Statement() {
  const ref = useRef(null)
  const { scrollYProgress: P } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const scale = useTransform(P, [0, 0.5], [1.4, 1])            // la photo rétrécit vers la largeur du texte
  const fade = useTransform(P, [0.86, 1], [0, 0.82])            // noir de fin sur la photo
  const slice = useTransform(P, [0.9, 1], [18, 0])              // découpe du texte
  const mask = useMotionTemplate`repeating-linear-gradient(0deg, #000 0, #000 ${slice}px, transparent ${slice}px, transparent 18px)`
  const textIn = useTransform(P, [0, 0.07], [40, 0])
  const textOp = useTransform(P, [0, 0.05], [0, 1])

  return (
    <section ref={ref} id="statement" className="relative bg-ink text-white" style={{ height: '260vh' }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {sats.map((c, i) => <Sat key={c.src} c={c} P={P} i={i} />)}

        <div className="absolute inset-0 grid place-items-center">
          <motion.div style={{ scale, width: 'clamp(250px, 38vw, 760px)', height: 'clamp(300px, 62vh, 700px)' }} className="relative overflow-hidden rounded-[3px] bg-coal">
            {centers.map((c, i) => <CenterImg key={c.src} c={c} i={i} n={centers.length} P={P} />)}
            <div className="absolute inset-0 bg-ink/35" />
            <motion.div style={{ opacity: fade }} className="absolute inset-0 bg-ink" />
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-0 grid place-items-center px-4">
          <motion.h2
            style={{ y: textIn, opacity: textOp, WebkitMaskImage: mask, maskImage: mask, fontStretch: '100%' }}
            className="text-center font-display text-[clamp(2.3rem,5.4vw,5.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,.35)]"
            aria-label="Des systèmes pensés pour la précision médicale."
          >
            {lines.map((l) => <span key={l} className="block" aria-hidden="true">{l}</span>)}
          </motion.h2>
        </div>
      </div>
    </section>
  )
}
