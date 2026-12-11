import { motion } from 'framer-motion'
import BlurText from './BlurText'
import { stack } from '../lib/data'
import { EASE_EXPO, VIEWPORT } from '../lib/motion'

const tagContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } },
}

const tagItem = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: EASE_EXPO } },
}

export default function Skills() {
  return (
    <section id="stack" className="bg-paper py-24 md:py-32">
      <div className="wrap">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <BlurText className="font-display text-[clamp(2.6rem,6.5vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.045em]" text="Compétences & technologies" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_EXPO }}
            className="max-w-sm text-muted"
          >
            Un socle polyvalent alliant ingénierie logicielle, science des données et technologies médicales.
          </motion.p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {stack.map((s, i) => (
            <motion.div
              key={s.code}
              initial={{ opacity: 0, y: 46 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ delay: i * 0.12, duration: 0.9, ease: EASE_EXPO }}
              whileHover={{ y: -8 }}
              className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white hover:shadow-2xl"
            >
              {/* Halo orange subtil au survol */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted group-hover:text-accent">{s.code}</span>
                  <span className="h-2 w-2 rounded-full bg-line transition-colors group-hover:bg-accent" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight">{s.title}</h3>
                <p className="mt-4 text-muted transition-colors group-hover:text-white/70">{s.text}</p>
              </div>

              <motion.div
                variants={tagContainer}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                className="mt-8 flex flex-wrap gap-2"
              >
                {s.tags.map((t) => (
                  <motion.span
                    key={t}
                    variants={tagItem}
                    whileHover={{ scale: 1.06 }}
                    className="rounded-full border border-line px-3 py-1 text-xs transition-colors group-hover:border-white/25 group-hover:bg-white/[0.06]"
                  >
                    {t}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
