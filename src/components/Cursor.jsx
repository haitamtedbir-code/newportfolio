import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { SPRING_SNAPPY } from '../lib/motion'

export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 360, damping: 28, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 360, damping: 28, mass: 0.35 })
  const [state, setState] = useState({ big: false, label: '', hide: false, down: false })

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const lab = e.target.closest?.('[data-cursor]')
      const link = e.target.closest?.('a, button')
      const label = lab?.dataset.cursor || ''
      const big = !!(lab || link)
      const hide = !!e.target.closest?.('#home')
      setState((s) => (s.big === big && s.label === label && s.hide === hide ? s : { ...s, big, label, hide }))
    }
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))
    const leave = () => setState((s) => ({ ...s, hide: true }))

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  const baseSize = state.label ? 86 : state.big ? 58 : 30
  const size = state.down ? baseSize * 0.82 : baseSize

  return (
    <>
      <motion.div
        className="cursor-ui pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: state.hide || state.label ? 0 : 1, scale: state.down ? 1.8 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="cursor-ui pointer-events-none fixed left-0 top-0 z-[100] grid place-items-center rounded-full border border-accent/75 shadow-[0_0_24px_rgba(232,98,44,0.18)]"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: state.hide ? 0 : 1,
          width: size,
          height: size,
          backgroundColor: state.label
            ? 'rgba(12,12,13,0.88)'
            : state.big
            ? 'rgba(232,98,44,0.18)'
            : 'rgba(232,98,44,0)',
          backdropFilter: state.label ? 'blur(6px)' : 'blur(0px)',
        }}
        transition={SPRING_SNAPPY}
      >
        <AnimatePresence mode="wait">
          {state.label && (
            <motion.span
              key={state.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-[10px] font-semibold uppercase tracking-widest text-white"
            >
              {state.label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
