import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { EASE_EXPO, VIEWPORT } from '../lib/motion'

const letter = {
  hidden: { opacity: 0, filter: 'blur(12px)', y: 22, rotateX: 25 },
  show: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    rotateX: 0,
    transition: { duration: 0.72, ease: EASE_EXPO },
  },
}

export default function BlurText({ text, as = 'h2', className = '', delay = 0, stagger = 0.025 }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      style={{ perspective: 800 }}
    >
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {[...w].map((c, i) => (
              <motion.span
                key={i}
                variants={letter}
                className="inline-block origin-bottom will-change-[filter,transform,opacity]"
              >
                {c}
              </motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
