import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { goTo } from '../lib/scroll'
import { jobs } from '../lib/career'
import { projects } from '../lib/projects'
import { EASE_EXPO, EASE_SHARP, Magnetic, VIEWPORT } from '../lib/motion'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '0px 0px -15% 0px' })
  useEffect(() => {
    if (!ref.current) return
    if (!inView) { ref.current.textContent = '0' + suffix; return }
    const c = animate(0, to, {
      duration: 1.8,
      ease: EASE_EXPO,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix },
    })
    return () => c.stop()
  }, [inView, to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

const START = new Date('2022-04-01')
const years = Math.max(1, Math.floor((Date.now() - START) / (365.25 * 24 * 3600 * 1000)))

const stats = [
  { to: years, suffix: '+', label: 'Années d’expérience, du terrain au digital' },
  { to: projects.length, suffix: '+', label: 'Plateformes IA & web conçues' },
  { to: jobs.length, suffix: '', label: 'Expériences professionnelles' },
]

const imgs = [
  { src: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80', alt: 'Code et IA', speed: -60, cls: 'md:col-span-4 aspect-[4/5]' },
  { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80', alt: 'Santé digitale', speed: 40, cls: 'md:col-span-5 aspect-[4/5] md:mt-24' },
  { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80', alt: 'Analyse de données', speed: -30, cls: 'md:col-span-3 aspect-[4/5] md:mt-10' },
]

function ParallaxImg({ src, alt, speed, cls }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.24, 1.04])
  return (
    <motion.figure
      ref={ref}
      initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)', opacity: 1 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 1.2, ease: EASE_SHARP }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-2xl shadow-lg transition-shadow duration-500 hover:shadow-2xl ${cls}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
    </motion.figure>
  )
}

function ScrollWord({ w, i, n, p }) {
  const start = (i / n) * 0.72
  const o = useTransform(p, [start, start + 0.16], [0.14, 1])
  const y = useTransform(p, [start, start + 0.16], [4, 0])
  return <motion.span style={{ opacity: o, y }} className="inline-block">{w}&nbsp;</motion.span>
}

function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.48'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => <ScrollWord key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
    </p>
  )
}

function ContactPill() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex translate-y-1/2 justify-center px-3">
      <Magnetic strength={0.2}>
        <motion.button
          onClick={() => goTo('contact')}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-5% 0px' }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE_EXPO }}
          whileTap={{ scale: 0.96 }}
          className="pointer-events-auto"
          aria-label="Discutons de vos objectifs : aller à la section contact"
          data-cursor="Contact"
        >
          <motion.span
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04 }}
            className="group flex items-center gap-3 rounded-full bg-white p-2 pr-2.5 text-left shadow-[0_24px_50px_-14px_rgba(0,0,0,.45)]"
          >
            <img src="/assets/avatar-haitam.png" alt="" className="hidden h-11 w-11 rounded-full object-cover sm:block" />
            <span className="hidden text-sm text-muted sm:block" aria-hidden="true">+</span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:scale-105">
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="pr-1 leading-tight">
              <span className="block whitespace-nowrap text-[14px] font-medium text-ink sm:text-[15px]">Discutons de vos objectifs</span>
              <span className="block whitespace-nowrap text-xs text-muted">Parlez avec Haitam</span>
            </span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
          </motion.span>
        </motion.button>
      </Magnetic>
    </div>
  )
}

export default function About() {
  return (
    <section id="apropos" className="bg-paper py-24 md:py-36">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1fr_3fr]">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
            className="text-sm text-muted"
          >
            Qui je suis
          </motion.p>
          <ScrollWords
            className="font-display text-[clamp(1.8rem,3.8vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
            text="Je transforme des problématiques médicales et opérationnelles en solutions logicielles concrètes. De la transcription clinique par IA à la gestion hospitalière, j’allie rigueur analytique, bases de données avancées et interfaces modernes."
          />
        </div>

        <div className="mt-20 grid gap-10 md:ml-[25%] md:grid-cols-3 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: '-10% 0px' }}
              transition={{ delay: i * 0.12, duration: 0.9, ease: EASE_EXPO }}
            >
              <div className="font-display text-[clamp(4.5rem,10vw,8.5rem)] font-extrabold leading-none tracking-[-0.05em] text-accent">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <p className="mt-3 max-w-[16rem] text-sm text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative mt-24 md:mt-32">
          <div className="grid gap-4 md:grid-cols-12 md:gap-6">
            {imgs.map((im) => <ParallaxImg key={im.alt} {...im} />)}
          </div>
          <ContactPill />
        </div>

        <div className="mx-auto mt-32 max-w-3xl text-center md:mt-40">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1, ease: EASE_EXPO }}
            className="font-display text-[clamp(1.7rem,3.2vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em]"
          >
            Je suis <strong className="font-extrabold">Haitam Tedbir</strong>, futur ingénieur passionné par la convergence entre l’IA et la santé —{' '}
            <span className="text-accent">des outils fiables au service du soin</span>.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1, delay: 0.1, ease: EASE_EXPO }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Architecture logicielle propre, données Python/SQL et interfaces pensées pour le terrain : je rends le développement{' '}
            <strong className="font-semibold text-ink">simple, fiable et mesurable.</strong>
          </motion.p>
          <Magnetic strength={0.2}>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => goTo('projets')}
              className="group mt-9 inline-flex items-center gap-4 rounded-full bg-ink py-2 pl-7 pr-2 text-base font-medium text-white shadow-lg transition-colors hover:bg-ink/90"
            >
              Voir mes projets
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-accent transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
