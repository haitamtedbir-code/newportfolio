import SpinStar from './SpinStar'
import { motion } from 'framer-motion'
import { Building2, ExternalLink } from 'lucide-react'
import BlurText from './BlurText'
import { certs, studies } from '../lib/career'
import { EASE_EXPO, VIEWPORT } from '../lib/motion'

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 46 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: 0.85, delay: i * 0.1, ease: EASE_EXPO },
})

export default function Education() {
  return (
    <section id="education" className="bg-ink py-24 text-white md:py-36">
      <div className="wrap">
        <div className="mb-16 max-w-4xl">
          <BlurText className="font-display text-[clamp(2.8rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]" text="Formation & certifications" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_EXPO }}
            className="mt-5 max-w-xl text-white/55"
          >
            Un solide parcours académique et des certifications reconnues en technologies numériques et intelligence artificielle.
          </motion.p>
        </div>

        <h3 className="mb-6 font-display text-2xl font-semibold md:text-3xl">Parcours académique</h3>
        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]">
          {studies.map((s, i) => (
            <motion.article
              key={s.title}
              {...rise(i)}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-3xl border border-white/10 bg-coal p-7 transition-colors duration-300 hover:border-accent/60 hover:bg-[#1b1b1e]"
            >
              <span className="w-fit rounded-full border border-accent/50 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{s.status}</span>
              <h4 className="mt-6 font-display text-2xl font-semibold leading-tight tracking-tight">{s.title}</h4>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-accent">
                <Building2 className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                {s.school}
              </p>
              <p className="mt-1 text-sm text-white/50">{s.date}</p>
              {s.tags && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75">{t}</span>)}
                </div>
              )}
              {s.points && (
                <ul className="mt-5 space-y-2 text-sm text-white/70">
                  {s.points.map((t) => <li key={t} className="flex gap-3"><SpinStar className="mt-[0.35em] h-3.5 w-3.5" />{t}</li>)}
                </ul>
              )}
            </motion.article>
          ))}
        </div>

        <h3 className="mb-6 mt-20 font-display text-2xl font-semibold md:text-3xl">Certifications professionnelles</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {certs.map((c, i) => (
            <motion.article
              key={c.title}
              {...rise(i)}
              whileHover={{ y: -6 }}
              className="group relative flex gap-4 rounded-3xl border border-white/10 bg-coal p-6 transition-colors duration-300 hover:border-accent/60 hover:bg-[#1b1b1e]"
            >
              <ExternalLink
                className="absolute right-5 top-5 h-4 w-4 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
              <img src={c.logo} alt={c.issuer} className="h-14 w-14 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105" />
              <div>
                <p className="text-xs font-semibold text-accent">{c.issuer}</p>
                <h4 className="mt-1 font-display text-xl font-semibold leading-snug tracking-tight">{c.title}</h4>
                <p className="mt-1 font-mono text-[11px] text-white/45">{c.date}</p>
                <p className="mt-3 text-sm text-white/65">{c.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
