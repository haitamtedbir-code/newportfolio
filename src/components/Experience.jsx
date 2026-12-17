import SpinStar from './SpinStar'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import BlurText from './BlurText'
import { jobs } from '../lib/career'
import { EASE_EXPO, VIEWPORT } from '../lib/motion'

const bulletVariants = {
  hidden: { opacity: 0, x: -12 },
  show: (idx) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: 0.15 + idx * 0.06, ease: EASE_EXPO },
  }),
}

export default function Experience() {
  return (
    <section id="experience" className="bg-ink py-24 text-white md:py-36">
      <div className="wrap">
        <div className="mb-14 max-w-3xl">
          <BlurText className="font-display text-[clamp(2.8rem,7vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]" text="Expérience professionnelle" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_EXPO }}
            className="mt-5 text-white/55"
          >
            Développement web, management d’équipe, création vidéo et support IT.
          </motion.p>
        </div>

        <div className="space-y-5">
          {jobs.map((j, i) => (
            <motion.article
              key={j.role}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.85, delay: i * 0.08, ease: EASE_EXPO }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-coal p-6 transition-colors duration-300 hover:border-accent/60 hover:bg-[#1b1b1e] md:p-9"
            >
              {/* Barre latérale d'accent au survol */}
              <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-y-100" />

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/55">
                <p className="flex items-center gap-3">
                  <span className="font-mono">{j.date}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />{j.place}</span>
                </p>
                <span className="rounded-full border border-accent/50 bg-accent/10 px-3 py-1 font-semibold text-accent">{j.type}</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight transition-colors group-hover:text-white md:text-4xl">{j.role}</h3>
              <p className="mt-3 flex items-center gap-3 font-semibold text-accent">
                <img src={j.logo} alt="" className="h-9 w-9 rounded-lg object-cover transition-transform duration-300 group-hover:scale-110" />
                {j.company}
              </p>
              <ul className="mt-6 grid gap-2.5 text-sm text-white/70 md:text-[15px]">
                {j.points.map((t, k) => (
                  <motion.li
                    key={t}
                    custom={k}
                    initial="hidden"
                    whileInView="show"
                    viewport={VIEWPORT}
                    variants={bulletVariants}
                    className="flex gap-3"
                  >
                    <SpinStar className="mt-[0.35em] h-3.5 w-3.5" />
                    {t}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
