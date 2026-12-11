import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Courbes & ressorts unifiés pour tout le portfolio
export const EASE_EXPO = [0.16, 1, 0.3, 1]
export const EASE_SHARP = [0.76, 0, 0.24, 1]

export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 32, mass: 0.6 }
export const SPRING_SMOOTH = { type: 'spring', stiffness: 220, damping: 26, mass: 0.8 }
export const SPRING_GENTLE = { type: 'spring', stiffness: 120, damping: 20, mass: 1 }

// Viewport cohérent avec marge négative pour éviter les déclenchements trop tardifs
export const VIEWPORT = { once: true, margin: '-8% 0px -8% 0px' }

// Bouton ou élément magnétique qui attire légèrement le curseur au survol
export function Magnetic({ children, strength = 0.32, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 })

  const handleMove = (e) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
