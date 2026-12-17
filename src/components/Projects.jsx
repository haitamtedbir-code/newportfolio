import SpinStar from './SpinStar'
import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import BlurText from './BlurText'
import { filters, rows } from '../lib/data'
import { projects } from '../lib/projects'
import { EASE_EXPO, EASE_SHARP, Magnetic, SPRING_SNAPPY, VIEWPORT } from '../lib/motion'

const galleryOf = (r) => r.gallery ?? r.images.map((src) => ({ type: 'image', src }))
const thumbOf = (it) => (it.type === 'video' ? it.poster : it.src)

function PlayBadge({ className = '' }) {
  return (
    <span className={`grid place-items-center rounded-full bg-white/95 text-ink shadow-xl ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-1/2 w-1/2 translate-x-[7%] fill-current"><path d="M8 5v14l11-7z" /></svg>
    </span>
  )
}

const slide = {
  enter: (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0, scale: 0.98 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (d) => ({ x: d > 0 ? '-35%' : '35%', opacity: 0, scale: 0.98 }),
}

function Gallery({ items, start = 0, title }) {
  const n = items.length
  const [[idx, dir], setState] = useState([start, 0])
  const go = (d) => setState(([i]) => [(i + d + n) % n, d])
  const jump = (k) => setState(([i]) => [k, k > i ? 1 : -1])

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [n])

  const it = items[idx]
  const arrow = 'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:scale-110 hover:bg-accent hover:text-white active:scale-95'

  return (
    <div className="mt-6" data-cursor="Glisser">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#f4f5f9]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={idx} custom={dir} variants={slide} initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.52, ease: EASE_EXPO }}
            drag={it.type === 'video' ? false : 'x'} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
            onDragEnd={(_, { offset, velocity }) => {
              if (offset.x < -70 || velocity.x < -450) go(1)
              else if (offset.x > 70 || velocity.x > 450) go(-1)
            }}
            className={`absolute inset-0 ${it.type === 'video' ? '' : 'cursor-grab active:cursor-grabbing'}`}
          >
            {it.type === 'video' ? (
              <video src={it.src} poster={it.poster} controls playsInline preload="metadata" className="h-full w-full bg-black object-contain" />
            ) : (
              <img src={it.src} alt={`${title} — ${it.label ?? idx + 1}`} draggable={false} className="h-full w-full select-none object-contain" />
            )}
          </motion.div>
        </AnimatePresence>

        {n > 1 && (
          <>
            <button onClick={() => go(-1)} className={`${arrow} left-3`} aria-label="Précédent">←</button>
            <button onClick={() => go(1)} className={`${arrow} right-3`} aria-label="Suivant">→</button>
          </>
        )}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-ink/75 px-3 py-1 font-mono text-[11px] text-white backdrop-blur">
          {idx + 1} / {n}{it.label ? ` · ${it.label}` : ''}
        </span>
      </div>

      {n > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {items.map((t, k) => (
            <motion.button
              key={k}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => jump(k)}
              aria-label={`Voir ${t.label ?? k + 1}`}
              aria-current={k === idx}
              className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-line transition md:w-28 ${k === idx ? 'border-accent shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
            >
              <img src={thumbOf(t)} alt="" className="h-full w-full object-cover" />
              {t.type === 'video' && <PlayBadge className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2" />}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}

function Modal({ index, start, onClose }) {
  const p = projects[index]
  const items = galleryOf(rows[index])
  useEffect(() => {
    window.__lenis?.stop()
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => { window.__lenis?.start(); window.removeEventListener('keydown', key) }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-center bg-black/75 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <motion.div
        initial={{ y: 70, scale: 0.94, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 50, scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.55, ease: EASE_EXPO }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-paper p-6 shadow-2xl md:p-10"
      >
        <div className="flex items-center justify-between text-sm text-muted">
          <span className="font-mono">{p.index}</span>
          <motion.button
            whileHover={{ rotate: 90, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-white"
            aria-label="Fermer"
          >
            ✕
          </motion.button>
        </div>
        <h3 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-6xl">{p.title}</h3>
        <p className="mt-3 text-muted">{p.subtitle}</p>
        <Gallery items={items} start={start} title={p.title} />
        <h4 className="mt-8 font-display text-xl font-semibold">Objectif et architecture</h4>
        <p className="mt-2 leading-relaxed text-ink/80">{p.desc}</p>
        <h4 className="mt-6 font-display text-xl font-semibold">Points clés techniques</h4>
        <ul className="mt-2 space-y-2">
          {p.points.map((t) => (
            <li key={t} className="flex gap-3 text-ink/80"><SpinStar className="mt-[0.35em] h-3.5 w-3.5" />{t}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</span>)}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="pill bg-ink text-white hover:bg-accent">Voir le projet en ligne ↗</a>
          )}
          {p.presentationLink && (
            <a href={p.presentationLink} target="_blank" rel="noreferrer" className="pill border border-line bg-white text-ink hover:bg-ink hover:text-white">Présentation détaillée →</a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function Row({ r, i, onOpen }) {
  const p = projects[i]
  const all = galleryOf(r)
  const tiles = all.slice(0, 3)
  const total = all.length
  return (
    <motion.article
      id={`projet-${i}`}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.22 } }}
      transition={{ duration: 0.6, ease: EASE_EXPO }}
      className="border-t border-line py-14 md:py-20"
    >
      <div className="relative mb-8 flex items-center justify-between text-sm text-muted">
        <span>{r.cat}</span>
        <span className="font-mono">/0{i + 1}</span>
        <motion.span
          className="absolute -bottom-3 left-0 h-px w-full origin-left bg-accent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.35, ease: EASE_EXPO }}
        />
      </div>

      <BlurText
        as="h3"
        stagger={0.03}
        className="font-display text-[clamp(3rem,9.5vw,9.5rem)] font-extrabold leading-[0.9] tracking-[-0.05em]"
        text={p.title}
      />

      {/* Bento : grande carte à gauche (vidéo en lecture auto), 2 miniatures empilées à droite */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-[2.05fr_1fr] sm:grid-rows-2 sm:aspect-[2.15/1]">
        {tiles.map((it, k) => {
          const cls = [
            'aspect-[4/3] sm:aspect-auto sm:row-span-2',
            'aspect-[16/10] sm:aspect-auto',
            'aspect-[16/10] sm:aspect-auto',
          ][k]
          const isVideo = it.type === 'video'
          return (
            <motion.div
              key={k}
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
              viewport={VIEWPORT}
              transition={{ duration: 1.05, delay: k * 0.14, ease: EASE_SHARP }}
              className={`overflow-hidden rounded-[22px] border border-line/80 bg-white shadow-sm ${cls}`}
            >
              <button
                type="button"
                onClick={() => onOpen(i, k)}
                data-cursor="Voir"
                aria-label={`Ouvrir ${p.title} — ${it.label ?? `image ${k + 1}`}`}
                className="group relative block h-full w-full overflow-hidden bg-[#f4f5f9]"
              >
                {isVideo && k === 0 ? (
                  <video
                    src={it.src}
                    poster={it.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <img
                    src={thumbOf(it)}
                    alt={`${p.title} — ${it.label ?? `aperçu ${k + 1}`}`}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                      r.contain ? 'object-contain' : r.screens ? 'object-cover object-top' : 'object-cover object-center'
                    }`}
                  />
                )}
                {isVideo && k === 0 && (
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/90 px-4 py-2 font-mono text-[11px] font-semibold text-white backdrop-blur md:text-xs">
                    <span className="text-accent">▶</span> Aperçu vidéo · Cliquer pour explorer
                  </span>
                )}
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Description à gauche, actions à droite */}
      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
        <p className="max-w-xl text-lg leading-relaxed text-ink md:text-xl">{p.subtitle}</p>
        <div className="flex flex-wrap gap-3 md:shrink-0">
          {p.link && (
            <Magnetic strength={0.2}>
              <a href={p.link} target="_blank" rel="noreferrer" className="pill group bg-accent text-white shadow-md hover:bg-ink">
                Démo live
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            </Magnetic>
          )}
          <Magnetic strength={0.2}>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpen(i, 0)}
              className="pill border border-line bg-white text-ink hover:bg-ink hover:text-white"
            >
              Détails techniques ({total} médias)
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const visible = rows.map((r, i) => [r, i]).filter(([r]) => filter === 'all' || r.tags.includes(filter))

  return (
    <section id="projets" className="bg-paper pb-10 pt-10">
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted">Études de cas sélectionnées</p>
          <LayoutGroup>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les projets">
              {filters.map((f) => (
                <motion.button
                  key={f.id}
                  whileTap={{ scale: 0.95 }}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium"
                >
                  {filter === f.id && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-ink shadow-md"
                      transition={SPRING_SNAPPY}
                    />
                  )}
                  <span className={`relative transition-colors ${filter === f.id ? 'text-white' : 'text-ink hover:text-accent'}`}>{f.label}</span>
                </motion.button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <AnimatePresence mode="popLayout">
          {visible.map(([r, i]) => <Row key={i} r={r} i={i} onOpen={(idx, k) => setOpen({ i: idx, k })} />)}
        </AnimatePresence>
      </div>

      <AnimatePresence>{open !== null && <Modal index={open.i} start={open.k} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
