import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* Zone à rayures verticales (fin de la séquence services) :
   les colonnes se remplissent d'encre une à une, de gauche à droite,
   et amènent vers la section sombre qui suit. */
const COLS = 56

function Col({ k, p }) {
  const s = (k / COLS) * 0.35
  const sy = useTransform(p, [0.05 + s, 0.05 + s + 0.35], [0, 1])
  return <motion.div style={{ scaleY: sy }} className="h-full origin-bottom bg-ink" />
}

export default function Stripes() {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <div
      ref={ref} aria-hidden="true"
      className="relative hidden h-[28vh] bg-paper md:block"
      style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(12,12,13,.09) 0 1px, transparent 1px 16px)' }}
    >
      <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
        {Array.from({ length: COLS }, (_, k) => <Col key={k} k={k} p={p} />)}
      </div>
    </div>
  )
}
