import SpinStar from './SpinStar'
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { process } from '../lib/data'
import { EASE_EXPO, VIEWPORT } from '../lib/motion'

const ids = [
  '1576091160399-112ba8d25d1d', '1576091160550-2173dba999ef', '1526256262350-7da7584cf5eb', '1519494026892-80bbd2d6fd0d',
  '1587854692152-cbe660dbde88', '1530497610245-94d3c16cda28', '1551288049-bebda4e38f71', '1518770660439-4636190af475',
  '1504868584819-f8e8b4b6d7e3', '1555949963-aa79dcee981c', '1460925895917-afdab827c52f',
]
const pool = ids.map((id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`)
const fallback = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/assets/presentation-haitam.jpg' }

function pick(n) {
  const a = [...pool]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a.slice(0, n)
}

function Card({ s, i, img }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: EASE_EXPO }}
      className="group flex h-[68vh] w-[min(82vw,560px)] shrink-0 flex-col gap-6 rounded-3xl border border-white/10 bg-coal p-4 transition-colors hover:border-accent/50"
    >
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-white/5">
        <img
          src={img}
          alt=""
          loading="lazy"
          onError={fallback}
          className="h-full w-full object-cover [filter:saturate(.85)_brightness(.85)] transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <span className="absolute bottom-2 left-5 font-display text-[6rem] font-extrabold leading-none tracking-[-0.06em] text-accent">
          0{i + 1}
        </span>
      </div>
      <div className="px-4 pb-4">
        <h3 className="font-display text-3xl font-semibold tracking-tight">{s.title}</h3>
        <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
          {s.items.map((t) => (
            <li key={t} className="flex gap-3">
              <SpinStar className="mt-[0.4em] h-3.5 w-3.5" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Process() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const imgs = useMemo(() => {
    const chosen = pick(process.length)
    chosen[1] = '/assets/services/architecture-ia.jpg'
    return chosen
  }, [])
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(p, [0, 1], [0, -dist])
  const word = useTransform(p, [0, 1], ['10%', '-40%'])

  useLayoutEffect(() => {
    const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  return (
    <section className="bg-ink text-white">
      {/* Desktop : défilement horizontal épinglé */}
      <div ref={ref} className="relative hidden h-[210vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.p
            style={{ x: word }}
            className="outline-text pointer-events-none absolute left-0 top-10 whitespace-nowrap font-display text-[22vw] font-extrabold leading-none tracking-[-0.06em] text-white/25"
          >
            méthode méthode
          </motion.p>
          <motion.div ref={track} style={{ x }} className="relative z-10 flex items-center gap-6 px-10 will-change-transform">
            <div className="w-[min(40vw,480px)] shrink-0 pr-6">
              <h2 className="font-display text-6xl font-extrabold leading-[0.95] tracking-[-0.04em]">Ma méthodologie de travail</h2>
              <p className="mt-5 text-white/60">De l’analyse du besoin clinique ou métier jusqu’au déploiement.</p>
              {/* Indicateur de progression horizontal */}
              <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">
                <motion.div style={{ scaleX: p }} className="h-full origin-left bg-accent" />
              </div>
            </div>
            {process.map((s, i) => <Card key={s.title} s={s} i={i} img={imgs[i]} />)}
          </motion.div>
        </div>
      </div>

      {/* Mobile : cartes empilées */}
      <div className="wrap space-y-4 py-20 md:hidden">
        <h2 className="mb-6 font-display text-5xl font-extrabold leading-none tracking-[-0.04em]">Ma méthodologie de travail</h2>
        {process.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.85, ease: EASE_EXPO }}
            className="rounded-3xl border border-white/10 bg-coal p-3"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <img src={imgs[i]} alt="" loading="lazy" onError={fallback} className="h-full w-full object-cover [filter:saturate(.85)_brightness(.85)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-1 left-4 font-display text-6xl font-extrabold leading-none text-accent">0{i + 1}</span>
            </div>
            <div className="px-3 pb-3">
              <h3 className="mt-5 font-display text-2xl font-semibold">{s.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
