import { useEffect, useRef, type ReactNode } from 'react'

/** Drawn in a 100 x 100 box stretched over the steps; it always runs downward. */
const PATH = 'M74 29.5 C74 36 30 31 30 37.5 L30 62.5 C30 69 74 65 74 71.5'

/**
 * Wraps the steps in a flight line. Our own drone flies along it as the page
 * is scrolled, and the line behind it turns solid. Large screens only.
 */
export function FlightPath({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const flown = useRef<SVGSVGElement>(null)
  const drone = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const el = box.current
    const line = path.current
    const trail = flown.current
    const craft = drone.current
    if (!el || !line || !trail || !craft) return

    const length = line.getTotalLength()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const place = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      // The drone keeps to the middle of the screen, whatever the page length.
      const middle = still ? 0 : ((window.innerHeight * 0.52 - rect.top) / rect.height) * 100
      let low = 0
      let high = length
      for (let i = 0; i < 14; i++) {
        const mid = (low + high) / 2
        if (line.getPointAtLength(mid).y < middle) low = mid
        else high = mid
      }
      const at = line.getPointAtLength(low)
      const ahead = line.getPointAtLength(Math.min(length, low + 1))
      const lean = Math.max(-12, Math.min(12, (ahead.x - at.x) * 14))
      craft.style.left = `${at.x}%`
      craft.style.top = `${at.y}%`
      craft.style.transform = `translate(-50%, -50%) rotate(${lean}deg)`
      trail.style.clipPath = `inset(0 0 ${100 - at.y}% 0)`
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(place)
    }

    place()
    const resize = new ResizeObserver(queue)
    resize.observe(el)
    window.addEventListener('scroll', queue, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', queue)
    }
  }, [])

  const svg = 'absolute inset-0 hidden h-full w-full lg:block'
  return (
    <div ref={box} className="relative">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={svg}>
        <path
          ref={path}
          d={PATH}
          fill="none"
          stroke="#2e6b45"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="3 9"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        ref={flown}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={svg}
      >
        <path
          d={PATH}
          fill="none"
          stroke="#2e6b45"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {children}
      <img
        ref={drone}
        src="/photos/sharabh.png"
        alt=""
        className="pointer-events-none absolute z-10 hidden w-44 drop-shadow-[0_26px_14px_rgb(10_28_18/0.35)] lg:block"
      />
    </div>
  )
}
