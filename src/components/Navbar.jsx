import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, FolderOpen, GraduationCap, House, Layers, Mail, User } from 'lucide-react'
import { goTo } from '../lib/scroll'
import { nav } from '../lib/data'
import Socials from './Socials'
import { formatPoint, randomCasablancaPoint } from '../lib/location'
import { EASE_EXPO, SPRING_SNAPPY } from '../lib/motion'

const icons = { home: House, user: User, layers: Layers, briefcase: Briefcase, folder: FolderOpen, cap: GraduationCap, mail: Mail }

function Clock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const tick = () =>
      setT(new Date().toLocaleTimeString('fr-FR', { timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit' }))
    tick()
    const i = setInterval(tick, 20000)
    return () => clearInterval(i)
  }, [])
  return <span className="font-mono">{t}</span>
}

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [point] = useState(randomCasablancaPoint)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.25 })

  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent shadow-[0_0_12px_rgba(232,98,44,0.8)]" />

      {/* En-tête persistant */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease: EASE_EXPO }}
        className="fixed top-5 z-50 hidden text-[13px] leading-snug text-white mix-blend-difference md:left-[30%] md:block"
      >
        <p className="flex items-center gap-2 font-mono text-[11px] opacity-60">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />
            <span className="relative h-2 w-2 rounded-full bg-white" />
          </span>
          {formatPoint(point)}
        </p>
        <p className="mt-0.5"><span className="opacity-60">Basé à :</span> <span className="font-semibold">Grand Casablanca, Maroc</span></p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.8, ease: EASE_EXPO }}
        className="fixed top-5 z-50 hidden text-[13px] leading-snug text-white mix-blend-difference lg:left-[58%] lg:block"
      >
        <p className="opacity-60">Me suivre</p>
        <Socials plain className="-ml-2 mt-0.5 gap-0.5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease: EASE_EXPO }}
        className="fixed right-5 top-5 z-50 hidden text-right text-[11px] leading-tight text-white mix-blend-difference md:right-10 md:block"
      >
        <p className="opacity-60">Heure locale</p>
        <p className="font-medium">Casablanca · <Clock /></p>
      </motion.div>

      <motion.nav
        aria-label="Navigation principale"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.95, delay: 0.65, ease: EASE_EXPO }}
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#14141a]/85 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl [scrollbar-width:none]">
          {nav.map((n) => {
            const Icon = icons[n.icon]
            const on = active === n.id
            return (
              <motion.a
                key={n.id}
                href={`#${n.id}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => { e.preventDefault(); setActive(n.id); goTo(n.id) }}
                aria-current={on ? 'true' : undefined}
                className={`relative flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-semibold transition-colors md:px-4 ${
                  on ? 'text-ink' : 'text-white/60 hover:text-white'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent shadow-[0_0_20px_rgba(232,98,44,0.45)]"
                    transition={SPRING_SNAPPY}
                  />
                )}
                <Icon className="relative h-4 w-4 transition-transform duration-300" strokeWidth={2.4} aria-hidden="true" />
                <span className={`relative ${on ? 'inline' : 'hidden md:inline'}`}>{n.label}</span>
              </motion.a>
            )
          })}
        </div>
      </motion.nav>
    </>
  )
}
