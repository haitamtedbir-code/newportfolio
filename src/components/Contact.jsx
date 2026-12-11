import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import BlurText from './BlurText'
import { modes } from '../lib/data'
import { EASE_EXPO, Magnetic, SPRING_SNAPPY, VIEWPORT } from '../lib/motion'

export default function Contact() {
  const [mode, setMode] = useState('stage')
  const [copied, setCopied] = useState(false)
  const m = modes[mode]

  const copy = () => {
    navigator.clipboard?.writeText('contact@haitamtedbir.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="overflow-hidden bg-paper pb-24 pt-20 md:pb-32">
      <div className="wrap">
        <div className="mb-10 max-w-2xl">
          <BlurText
            className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]"
            text="Travaillons ensemble"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_EXPO }}
            className="mt-4 text-muted"
          >
            Disponible pour un stage, des projets collaboratifs en e-santé ou du développement web et data.
          </motion.p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.6fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 46 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, ease: EASE_EXPO }}
            className="flex min-h-[30rem] flex-col justify-between rounded-3xl bg-ink p-7 text-white shadow-xl md:p-10"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3, ease: EASE_EXPO }}
                >
                  <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{m.title}</h3>
                  <p className="mt-3 max-w-md text-white/60">{m.desc}</p>
                </motion.div>
              </AnimatePresence>
              <LayoutGroup>
                <div className="flex h-fit shrink-0 rounded-full bg-white/10 p-1" role="tablist">
                  {Object.entries(modes).map(([k, v]) => (
                    <motion.button
                      key={k}
                      whileTap={{ scale: 0.95 }}
                      role="tab"
                      aria-selected={mode === k}
                      onClick={() => setMode(k)}
                      className="relative rounded-full px-4 py-2 text-sm font-medium"
                    >
                      {mode === k && (
                        <motion.span
                          layoutId="mode-pill"
                          className="absolute inset-0 rounded-full bg-accent shadow-md"
                          transition={SPRING_SNAPPY}
                        />
                      )}
                      <span className="relative">{v.label}</span>
                    </motion.button>
                  ))}
                </div>
              </LayoutGroup>
            </div>

            <div className="mt-10">
              <p className="mb-4 font-display text-lg font-semibold">Ce que j’apporte à votre équipe</p>
              <AnimatePresence mode="wait">
                <motion.ul
                  key={mode}
                  className="grid gap-3 sm:grid-cols-2"
                  initial="h"
                  animate="s"
                  exit="h"
                  transition={{ staggerChildren: 0.045 }}
                >
                  {m.items.map((t) => (
                    <motion.li
                      key={t}
                      variants={{
                        h: { opacity: 0, x: -16 },
                        s: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE_EXPO } },
                      }}
                      className="flex items-center gap-3 text-sm text-white/85"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-[10px]">✓</span>
                      {t}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 46 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE_EXPO }}
            className="flex flex-col justify-between rounded-3xl border border-line bg-white p-7 shadow-sm md:p-8"
          >
            <div>
              <div className="flex items-center gap-3">
                <img src="/assets/avatar-haitam.png" alt="Haitam Tedbir" className="h-14 w-14 rounded-full object-cover" />
                <span className="flex items-center gap-2 text-sm text-emerald-600">
                  <span className="h-2 w-2 animate-pulseDot rounded-full bg-emerald-500" />
                  Ouvert aux opportunités
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight">Démarrer une conversation</h3>
              <p className="mt-3 text-muted">Discutons de vos projets en intelligence artificielle, santé digitale ou développement web.</p>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={copy}
                className="mt-6 flex w-full items-center justify-between rounded-xl border border-line px-4 py-3 text-left text-sm transition-colors hover:border-ink"
              >
                <span>✉ contact@haitamtedbir.com</span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-muted" aria-live="polite">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-semibold">Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copier</span>
                    </>
                  )}
                </span>
              </motion.button>
              <a href="https://medinoteai.netlify.app/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm underline-offset-4 transition-colors hover:text-accent hover:underline">
                ↗ Voir MediNOTE AI
              </a>
              <p className="mt-2 text-sm text-muted">Grand Casablanca, Maroc</p>
            </div>

            <Magnetic strength={0.18} className="w-full">
              <a href="mailto:contact@haitamtedbir.com" className="pill group mt-8 flex w-full justify-between bg-ink pr-2 text-white shadow-md hover:bg-accent">
                Envoyer un message
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
