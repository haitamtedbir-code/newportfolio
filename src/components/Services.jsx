import { useEffect, useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SpinStar from './SpinStar'
import BlurText from './BlurText'
import { goTo } from '../lib/scroll'
import { services, strips, order, fallback } from '../lib/services'
import { HR } from '../lib/services'
import ServicesStage from './ServicesStage'

const ease = [0.16, 1, 0.3, 1]

const stripV = {
  hidden: { opacity: 0, y: 60, filter: 'blur(14px)', clipPath: 'inset(100% 0 0 0)' },
  show: (i) => ({
    opacity: 1, y: 0, filter: 'blur(0px)', clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 1.1, delay: order[i] * 0.11, ease: [0.76, 0, 0.24, 1] },
  }),
}


function Sliced({ src, alt }) {
  const n = strips.length
  const col = (i) => ({ left: `${(i / n) * 100}%`, width: `${100 / n - 0.8}%` })
  return (
    <motion.div
      role="img" aria-label={alt}
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
      className="relative mb-[12.5%] aspect-[16/11] w-full"
    >
      {strips.map((st, i) => (
        <motion.div
          key={i} custom={i} variants={stripV}
          className="absolute overflow-hidden bg-line will-change-transform"
          style={{ ...col(i), top: `${st.a * 100}%`, height: `${st.h * 100}%` }}
        >
          <img
            src={src} alt="" loading="lazy" draggable={false} onError={fallback}
            className="absolute max-w-none object-cover"
            style={{ width: `${n * 100}%`, height: `${100 / st.h}%`, left: `${-i * 100}%`, top: `${-(st.a / st.h) * 100}%` }}
          />
        </motion.div>
      ))}

      {/* Reflet : le bas de chaque bande, retourné, flouté et qui s'estompe */}
      {strips.map((st, i) => {
        const bottom = st.a + st.h
        return (
          <motion.div
            key={`r${i}`} custom={i} variants={stripV} aria-hidden="true"
            className="pointer-events-none absolute will-change-transform"
            style={{ ...col(i), top: `${bottom * 100}%`, height: `${HR * 100}%` }}
          >
            <div
              className="absolute inset-0 -scale-y-100 overflow-hidden [filter:blur(3px)]"
              style={{ WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,.5), transparent 92%)', maskImage: 'linear-gradient(to top, rgba(0,0,0,.5), transparent 92%)' }}
            >
              <img
                src={src} alt="" loading="lazy" draggable={false} onError={fallback}
                className="absolute max-w-none object-cover"
                style={{ width: `${n * 100}%`, height: `${100 / HR}%`, left: `${-i * 100}%`, top: `${-((bottom - HR) / HR) * 100}%` }}
              />
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

const listV = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } } }
const itemV = {
  hidden: { opacity: 0, x: -14, filter: 'blur(10px)' },
  show: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
}

function Block({ s, i }) {
  const ref = useRef(null)
  // Quand le bloc quitte l'écran par le haut, il se floute et s'efface
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const opacity = useTransform(p, [0.45, 1], [1, 0.2])
  const filter = useTransform(p, [0.45, 1], ['blur(0px)', 'blur(12px)'])

  return (
    <motion.article ref={ref} style={{ opacity, filter }} className="py-14 md:py-20">
      <div className="relative mb-8 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted md:text-[13px]">
        <span>{s.label}</span>
        <span>/0{i + 1}</span>
        <span className="absolute -bottom-3 left-0 h-px w-full bg-line" />
        <motion.span
          className="absolute -bottom-3 left-0 h-px w-full origin-left bg-accent"
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }}
        />
      </div>

      <BlurText
        as="h3" stagger={0.035}
        className="font-display text-[clamp(2.6rem,8.4vw,8.6rem)] font-extrabold leading-[0.92] tracking-[-0.05em]"
        text={s.title}
      />

      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7">
          <Sliced src={s.img} alt={s.title} />
          <p className="max-w-xl text-lg leading-relaxed text-ink/60">{s.text}</p>
          <button
            onClick={() => goTo(s.project)} data-cursor="Voir"
            className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-[6px]"
          >
            Voir le projet
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>

        <motion.ul
          variants={listV} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
          className="space-y-5 self-start md:col-span-4 md:col-start-9 md:pt-2"
        >
          {s.points.map((t) => (
            <motion.li key={t} variants={itemV} className="flex items-start gap-4 text-xl leading-snug text-ink/75 md:text-[1.35rem]">
              <SpinStar className="mt-1 h-5 w-5" />
              {t}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  )
}

function Word() {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const visible = useInView(ref, { margin: '200px 0px' })
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(p, [0, 0.5, 1], [1.06, 1.0, 1.06])

  // La vidéo ne tourne que lorsque la section est proche de l'écran (et pas si « réduire les animations » est activé)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (visible && !reduce) v.play().catch(() => {})
    else v.pause()
  }, [visible])

  return (
    <div ref={ref} className="relative isolate overflow-hidden">
      {/* Vidéo en arrière-plan, visible uniquement à travers les lettres */}
      <motion.video
        ref={videoRef} src="/assets/services/bg.mp4" poster="/assets/services/bg.jpg"
        muted loop playsInline preload="auto" aria-hidden="true" style={{ scale }}
        className="absolute inset-0 h-full w-full object-cover object-center [filter:brightness(.95)_contrast(1.08)_saturate(1.05)]"
      />
      {/* Calque papier + texte noir : le mode « lighten » laisse apparaître la vidéo uniquement dans les lettres */}
      <h2
        aria-label="Services"
        className="relative select-none whitespace-nowrap bg-paper pt-[0.14em] text-center font-display text-[clamp(4rem,29.5vw,34rem)] font-extrabold leading-[0.86] tracking-[-0.05em] text-black mix-blend-lighten"
      >
        services
      </h2>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="bg-paper pb-24 pt-6 md:pb-0">
      <Word />

      <div className="wrap">
        <motion.p
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8, ease }}
          className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:text-xs"
        >
          Ce que je fais de mieux, et ce dont votre projet a le plus besoin.
        </motion.p>

        <div className="mt-10 md:hidden">
          {services.map((s, i) => <Block key={s.title} s={s} i={i} />)}
        </div>
      </div>

      <ServicesStage />
    </section>
  )
}
