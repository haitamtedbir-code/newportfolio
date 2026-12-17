import { Fragment, useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SpinStar from './SpinStar'
import { goTo } from '../lib/scroll'
import { HR, fallback, order, services, strips } from '../lib/services'

/*  Scène épinglée (bureau) : les services restent à la même place,
    le suivant monte par-dessus en floutant le précédent.
    Tout est piloté par le scroll (ligne orange, titre, bandes, liste). */

const N = services.length
const RISE = 0.1          // part du scroll utilisée pour la montée d'une scène
const LEN = 0.7 / N       // durée du dévoilement d'une scène

function Ch({ c, i, n, r }) {
  const s = 0.08 + (i / n) * 0.3
  const t = useTransform(r, [s, s + 0.1], [0, 1])
  const y = useTransform(t, [0, 1], [18, 0])
  const bl = useTransform(t, [0, 1], [14, 0])
  const filter = useMotionTemplate`blur(${bl}px)`
  return <motion.span style={{ opacity: t, y, filter }} className="inline-block will-change-[filter,transform]">{c}</motion.span>
}

function Title({ text, r }) {
  const n = [...text.replace(/ /g, '')].length
  let k = 0
  return (
    <h3
      aria-label={text}
      className={`font-display font-extrabold leading-[0.92] tracking-[-0.05em] ${
        text.length > 28 ? 'text-[clamp(2.2rem,min(6.3vw,11vh),7rem)]' : 'text-[clamp(2.6rem,min(8.4vw,13.5vh),8.6rem)]'
      }`}
    >
      {text.split(' ').map((w, wi, arr) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {[...w].map((c) => { const idx = k++; return <Ch key={idx} c={c} i={idx} n={n} r={r} /> })}
          </span>
          {wi < arr.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </h3>
  )
}

function StripPair({ st, i, src, r }) {
  const n = strips.length
  const s = 0.3 + order[i] * 0.07
  const t = useTransform(r, [s, s + 0.2], [0, 1])
  const y = useTransform(t, [0, 1], [60, 0])
  const bl = useTransform(t, [0, 1], [14, 0])
  const cl = useTransform(t, [0, 1], [100, 0])
  const filter = useMotionTemplate`blur(${bl}px)`
  const clipPath = useMotionTemplate`inset(${cl}% 0 0 0)`
  const col = { left: `${(i / n) * 100}%`, width: `${100 / n - 0.8}%` }
  const bottom = st.a + st.h
  const shared = { opacity: t, y, filter, clipPath }
  return (
    <>
      <motion.div className="absolute overflow-hidden bg-line will-change-transform" style={{ ...col, top: `${st.a * 100}%`, height: `${st.h * 100}%`, ...shared }}>
        <img src={src} alt="" loading="lazy" draggable={false} onError={fallback} className="absolute max-w-none object-cover"
          style={{ width: `${n * 100}%`, height: `${100 / st.h}%`, left: `${-i * 100}%`, top: `${-(st.a / st.h) * 100}%` }} />
      </motion.div>
      <motion.div aria-hidden="true" className="pointer-events-none absolute will-change-transform"
        style={{ ...col, top: `${bottom * 100}%`, height: `${HR * 100}%`, ...shared }}>
        <div className="absolute inset-0 -scale-y-100 overflow-hidden [filter:blur(3px)]"
          style={{ WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,.5), transparent 92%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,.5), transparent 92%)' }}>
          <img src={src} alt="" loading="lazy" draggable={false} onError={fallback} className="absolute max-w-none object-cover"
            style={{ width: `${n * 100}%`, height: `${100 / HR}%`, left: `${-i * 100}%`, top: `${-((bottom - HR) / HR) * 100}%` }} />
        </div>
      </motion.div>
    </>
  )
}

function Bullet({ t, j, r }) {
  const s = 0.5 + j * 0.07
  const p = useTransform(r, [s, s + 0.12], [0, 1])
  const x = useTransform(p, [0, 1], [-14, 0])
  const bl = useTransform(p, [0, 1], [10, 0])
  const filter = useMotionTemplate`blur(${bl}px)`
  return (
    <motion.li style={{ opacity: p, x, filter }} className="flex items-start gap-4 text-[clamp(1.05rem,1.45vw,1.45rem)] leading-snug text-ink/70">
      <SpinStar className="mt-[0.2em] h-[1.1em] w-[1.1em]" delay={j * 0.12} />
      {t}
    </motion.li>
  )
}

function Scene({ s, i, P }) {
  const first = i === 0
  const last = i === N - 1
  const a = i / N
  const start = first ? 0 : a - RISE
  const r = useTransform(P, [start, start + LEN], [0, 1])
  const rise = useTransform(P, [a - RISE, a], ['100%', '0%'])
  const ex = (i + 1) / N - RISE
  const blurPx = useTransform(P, last ? [2, 3] : [ex, ex + RISE], [0, 16])
  const opacity = useTransform(P, last ? [2, 3] : [ex, ex + RISE], [1, 0.3])
  const filter = useMotionTemplate`blur(${blurPx}px)`

  const lineX = useTransform(r, [0.02, 0.55], [0, 1])
  const lab = useTransform(r, [0, 0.06], [0, 1])
  const labBlur = useTransform(r, [0, 0.06], [8, 0])
  const labFilter = useMotionTemplate`blur(${labBlur}px)`
  const idx = useTransform(r, [0.05, 0.15], [0, 1])
  const para = useTransform(r, [0.82, 0.95], [0, 1])
  const paraY = useTransform(r, [0.82, 0.95], [14, 0])

  return (
    <motion.div style={{ y: first ? 0 : rise, filter, opacity, zIndex: i + 1 }} className="absolute inset-0 bg-paper will-change-transform">
      <div className="wrap h-full pt-[clamp(5.2rem,12.5vh,8rem)]">
        <div className="relative flex items-baseline justify-between pb-4">
          <motion.span style={{ opacity: lab, filter: labFilter }} className="font-mono text-[13px] uppercase tracking-[0.14em] text-ink/60">{s.label}</motion.span>
          <motion.span style={{ opacity: idx }} className="font-display text-[clamp(1.4rem,2.1vw,2.2rem)] font-medium leading-none text-ink/25">/0{i + 1}</motion.span>
          <span className="absolute bottom-0 left-0 h-px w-full bg-ink/10" />
          <motion.span style={{ scaleX: lineX }} className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent" />
        </div>

        <div className="mt-[3.2vh]"><Title text={s.title} r={r} /></div>

        <div className="mt-[3.4vh] grid grid-cols-12 gap-6">
          <div className="col-span-7">
            <div role="img" aria-label={s.title} className="relative" style={{ width: 'min(100%, 68vh, 40rem)', aspectRatio: '2.05 / 1.2' }}>
              <div className="absolute inset-x-0 top-0" style={{ height: `${100 / 1.2}%` }}>
                {strips.map((st, k) => <StripPair key={k} st={st} i={k} src={s.img} r={r} />)}
              </div>
            </div>
            <motion.div style={{ opacity: para, y: paraY }} className="max-w-md">
              <p className="text-[clamp(.95rem,1.15vw,1.15rem)] leading-relaxed text-ink/55">{s.text}</p>
              <button onClick={() => goTo(s.project)} data-cursor="Voir"
                className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">
                Voir le projet
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </motion.div>
          </div>
          <ul className="col-span-4 col-start-9 space-y-[2.2vh] self-start pt-1">
            {s.points.map((t, j) => <Bullet key={t} t={t} j={j} r={r} />)}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesStage() {
  const ref = useRef(null)
  const { scrollYProgress: P } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <div ref={ref} className="relative hidden md:block" style={{ height: `${N * 75}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-paper">
        {services.map((s, i) => <Scene key={s.title} s={s} i={i} P={P} />)}
      </div>
    </div>
  )
}
