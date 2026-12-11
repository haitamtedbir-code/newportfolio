import { useEffect, useRef } from 'react'

/* Maillage en losanges + étoiles qui scintillent.
   Autour du curseur, le maillage se bombe (effet lentille) et s'éclaire. */
export default function FaceMesh() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const S = 34
    let w = 0, h = 0, raf = 0, visible = true
    let stars = []
    const tgt = { x: -999, y: -999, on: 0 }
    const cur = { x: -999, y: -999, on: 0 }

    const resize = () => {
      w = cv.clientWidth; h = cv.clientHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = w < 700 ? 9 : 20
      stars = Array.from({ length: n }, () => ({
        x: w * (0.28 + Math.random() * 0.62), y: h * (0.08 + Math.random() * 0.62),
        s: 4 + Math.random() * 8, p: Math.random() * 6.28, v: 0.5 + Math.random() * 1.1,
      }))
    }

    const move = (e) => {
      const r = cv.getBoundingClientRect()
      const x = (e.clientX - r.left) * (w / r.width)
      const y = (e.clientY - r.top) * (h / r.height)
      tgt.x = x; tgt.y = y
      tgt.on = x > -80 && x < w + 80 && y > -80 && y < h + 80 ? 1 : 0
    }
    const leave = () => { tgt.on = 0 }

    const draw = (t) => {
      raf = requestAnimationFrame(draw)
      if (!visible || document.hidden) return
      cur.x += (tgt.x - cur.x) * 0.2; cur.y += (tgt.y - cur.y) * 0.2; cur.on += (tgt.on - cur.on) * 0.12
      ctx.clearRect(0, 0, w, h)

      const R = 120, K = 0.42
      const cols = Math.ceil(w / S) + 2, rows = Math.ceil(h / S) + 2
      const px = new Float32Array(cols * rows), py = new Float32Array(cols * rows), pf = new Float32Array(cols * rows)
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i
        let x = i * S, y = j * S, f = 0
        if (cur.on > 0.01) {
          const dx = x - cur.x, dy = y - cur.y
          f = Math.exp(-(dx * dx + dy * dy) / (R * R)) * cur.on
          const m = 1 + K * f
          x = cur.x + dx * m; y = cur.y + dy * m
        }
        px[k] = x; py[k] = y; pf[k] = f
      }

      const buckets = [[], [], [], []] // 0 = base, 1..3 = plus lumineux
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1
        const f = (pf[a] + pf[b] + pf[c] + pf[d]) / 4
        const bi = f > 0.55 ? 3 : f > 0.22 ? 2 : f > 0.05 ? 1 : 0
        buckets[bi].push(a, b, c, d)
      }
      const styles = ['rgba(255,214,180,.075)', 'rgba(255,214,180,.16)', 'rgba(255,220,190,.3)', 'rgba(255,230,205,.5)']
      buckets.forEach((arr, bi) => {
        if (!arr.length) return
        ctx.strokeStyle = styles[bi]; ctx.lineWidth = bi === 3 ? 1.1 : 0.8
        ctx.beginPath()
        for (let q = 0; q < arr.length; q += 4) {
          const a = arr[q], b = arr[q + 1], c = arr[q + 2], d = arr[q + 3]
          ctx.moveTo(px[a], py[a]); ctx.lineTo(px[b], py[b])
          ctx.moveTo(px[a], py[a]); ctx.lineTo(px[c], py[c])
          ctx.moveTo(px[a], py[a]); ctx.lineTo(px[d], py[d])
          ctx.moveTo(px[b], py[b]); ctx.lineTo(px[c], py[c])
        }
        ctx.stroke()
      })

      // étoiles
      for (const s of stars) {
        const a = reduce ? 0.5 : Math.pow(Math.max(0, Math.sin(t * 0.001 * s.v + s.p)), 3)
        if (a < 0.02) continue
        ctx.strokeStyle = `rgba(255,238,220,${a * 0.9})`; ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(s.x - s.s, s.y); ctx.lineTo(s.x + s.s, s.y)
        ctx.moveTo(s.x, s.y - s.s); ctx.lineTo(s.x, s.y + s.s)
        ctx.stroke()
        ctx.fillStyle = `rgba(255,245,235,${a})`
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.2, 0, 6.28); ctx.fill()
      }
    }

    resize()
    const ro = new ResizeObserver(resize); ro.observe(cv)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(cv)
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full mix-blend-screen"
      style={{
        WebkitMaskImage: 'radial-gradient(ellipse 62% 70% at 60% 40%, #000 25%, transparent 72%)',
        maskImage: 'radial-gradient(ellipse 62% 70% at 60% 40%, #000 25%, transparent 72%)',
      }}
    />
  )
}
