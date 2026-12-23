import { useEffect, useRef } from 'react'
import { Photo } from './Photo'

const photo = 'drift absolute inset-0 h-full w-full origin-[50%_30%] object-cover'

/**
 * The hero's forest, with our own drone over it. It follows the pointer and
 * lights the trees inside its ring; left alone, it patrols. It always stays
 * above the headline, so the words are never covered.
 */
export function HeroFlight() {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    const panel = el?.parentElement
    const text = panel?.querySelector<HTMLElement>('[data-hero-text]')
    if (!el || !panel || !text) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let radius = 0
    let top = 0
    let bottom = 0
    let pointer: { x: number; y: number } | null = null
    let x = 0
    let y = 0
    let frame = 0
    let last = 0

    const clamp = (v: number, min: number, max: number) => Math.min(Math.max(max, min), Math.max(min, v))
    const patrol = (t: number) => ({
      // On phones the sky fills the right side, so it keeps to the trees.
      x: width * ((width < 640 ? 0.42 : 0.74) + 0.1 * Math.sin(t / 4200)),
      y: top + (bottom - top) * (0.45 + 0.3 * Math.sin(t / 2900)),
    })
    const draw = (lean: number) => {
      el.style.setProperty('--x', `${x.toFixed(1)}px`)
      el.style.setProperty('--y', `${y.toFixed(1)}px`)
      el.style.setProperty('--lean', `${lean.toFixed(2)}deg`)
    }
    const measure = () => {
      const first = !width
      width = panel.clientWidth
      const free = text.getBoundingClientRect().top - panel.getBoundingClientRect().top
      radius = clamp(free * 0.27, 34, 120)
      top = radius * 1.35
      bottom = free - radius - 14
      el.style.setProperty('--r', `${radius}px`)
      if (first || still) {
        ;({ x, y } = patrol(0))
        draw(0)
      }
    }
    const tick = (now: number) => {
      const step = Math.min(50, now - last)
      last = now
      const goal = pointer
        ? { x: clamp(pointer.x, radius, width - radius), y: clamp(pointer.y, top, bottom) }
        : patrol(now)
      const ease = 1 - Math.exp(-step / 320)
      const dx = (goal.x - x) * ease
      x += dx
      y += (goal.y - y) * ease
      draw(clamp(dx * 1.6, -14, 14))
      frame = requestAnimationFrame(tick)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const rect = panel.getBoundingClientRect()
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const leave = () => {
      pointer = null
    }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(panel)
    // Only fly while the hero is on screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    })
    seen.observe(panel)
    if (!still) {
      panel.addEventListener('pointermove', move)
      panel.addEventListener('pointerleave', leave)
    }
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
      panel.removeEventListener('pointermove', move)
      panel.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden [--lean:0deg] [--r:0px] [--x:74%] [--y:30%]"
    >
      <Photo name="hillside" eager className={photo} />
      <div className="absolute inset-0 [clip-path:circle(var(--r)_at_var(--x)_var(--y))]">
        <Photo name="hillside" eager className={`${photo} brightness-[1.6]`} />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-forest via-forest/70 via-45% to-forest/5 to-85%" />
      <div className="absolute top-0 left-0 h-0 w-0 translate-x-(--x) translate-y-(--y)">
        <span className="absolute h-[calc(var(--r)*2)] w-[calc(var(--r)*2)] -translate-1/2 rounded-full border-2 border-marigold" />
        <img
          src="/photos/sharabh.png"
          alt=""
          className="absolute w-[calc(var(--r)*1.9)] max-w-none -translate-x-1/2 -translate-y-[110%] rotate-(--lean)"
        />
      </div>
    </div>
  )
}
