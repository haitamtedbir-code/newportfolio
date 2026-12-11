import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUp, Mail, MapPin } from 'lucide-react'
import Socials from './Socials'
import { goTo } from '../lib/scroll'
import { EASE_EXPO, Magnetic, SPRING_SNAPPY, VIEWPORT } from '../lib/motion'

const navigation = [
  ['Accueil', 'home'],
  ['À propos', 'apropos'],
  ['Services', 'services'],
  ['Projets', 'projets'],
  ['Expérience', 'experience'],
  ['Contact', 'contact'],
]
const expertise = ['IA & data', 'Développement web', 'E-santé', 'Design produit']

function FooterLink({ id, children }) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => { e.preventDefault(); goTo(id) }}
      className="group inline-flex items-center gap-2 text-white/55 transition-colors hover:text-white"
    >
      <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
      {children}
    </a>
  )
}

export default function Footer() {
  const [top, setTop] = useState(false)
  useEffect(() => {
    const on = () => setTop(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <footer className="relative overflow-hidden bg-ink px-5 pb-28 pt-14 text-sm text-white md:px-10 md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-48 h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-[110px]" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.85, ease: EASE_EXPO }}
        className="relative mx-auto max-w-[1280px]"
      >
        <div className="grid gap-12 rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 md:grid-cols-[1.3fr_auto] md:items-end md:p-12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">Une idée à concrétiser ?</span>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[0.98] tracking-[-0.04em] md:text-6xl">
              Construisons quelque chose <span className="text-white/45">d’utile.</span>
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/55">
              IA en santé, produits web et expériences numériques pensées pour les personnes qui les utilisent.
            </p>
          </div>
          <Magnetic strength={0.16}>
            <a href="mailto:contact@haitamtedbir.com" className="group inline-flex items-center gap-4 rounded-full bg-accent px-6 py-4 font-semibold text-white shadow-lg shadow-accent/15 transition-colors hover:bg-white hover:text-ink">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Parlons de votre projet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>

        <div className="grid gap-10 border-b border-white/10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-8 md:py-14">
          <div>
            <a href="#home" onClick={(e) => { e.preventDefault(); goTo('home') }} className="inline-flex items-baseline font-display text-2xl font-extrabold tracking-tight">
              Haitam<span className="ml-1 text-white/55">Tedbir</span><span className="text-accent">.</span>
            </a>
            <p className="mt-4 max-w-xs leading-relaxed text-white/50">
              Ingénierie digitale & intelligence artificielle en santé.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs text-white/40">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Casablanca, Maroc
            </p>
            <Socials className="mt-5" />
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">Navigation</h3>
            <ul className="mt-5 space-y-3">
              {navigation.map(([label, id]) => <li key={id}><FooterLink id={id}>{label}</FooterLink></li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">Domaines</h3>
            <ul className="mt-5 space-y-3">
              {expertise.map((label) => <li key={label}><FooterLink id="stack">{label}</FooterLink></li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">Contact direct</h3>
            <a href="mailto:contact@haitamtedbir.com" className="mt-5 inline-block text-white/75 transition-colors hover:text-accent">contact@haitamtedbir.com</a>
            <p className="mt-3 text-xs leading-relaxed text-white/40">Disponible pour un stage, une collaboration ou un projet web.</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/35 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Haitam Tedbir. Tous droits réservés.</span>
          <span>Conçu avec soin à Casablanca · Suptech</span>
        </div>
      </motion.div>

      <AnimatePresence>
        {top && (
          <div className="fixed bottom-5 right-5 z-50 md:bottom-8 md:right-8">
            <Magnetic strength={0.3}>
              <motion.button
                initial={{ opacity: 0, y: 16, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.7 }}
                transition={SPRING_SNAPPY}
                whileTap={{ scale: 0.9 }}
                onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
                aria-label="Retour en haut"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#14141a]/85 text-white shadow-xl backdrop-blur-xl transition-colors hover:border-accent hover:bg-accent"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </Magnetic>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
