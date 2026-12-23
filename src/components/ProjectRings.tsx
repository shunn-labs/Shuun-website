interface ProjectRingsProps {
  total: number
  lit: number
  className?: string
}

/**
 * One dot per project, grown outward ring by ring like a tree's section.
 * The lit ones form the heartwood.
 */
function layout(total: number) {
  const dots: [number, number][] = [[0, 0]]
  for (let ring = 1; dots.length < total; ring++) {
    const count = Math.min(ring * 6, total - dots.length)
    for (let k = 0; k < count; k++) {
      const angle = (k / count) * Math.PI * 2 - Math.PI / 2 + ring * 0.21
      dots.push([Math.cos(angle) * ring, Math.sin(angle) * ring])
    }
  }
  return dots
}

export function ProjectRings({ total, lit, className }: ProjectRingsProps) {
  const dots = layout(total)
  const reach = Math.ceil(Math.hypot(...dots[total - 1])) + 0.5

  return (
    <svg
      viewBox={`${-reach} ${-reach} ${reach * 2} ${reach * 2}`}
      role="img"
      aria-label={`${total} dots in rings, one per project. The ${lit} at the centre are lit.`}
      className={`read ${className ?? ''}`}
    >
      {dots.map(([x, y], i) => (
        <circle
          key={i}
          cx={x.toFixed(3)}
          cy={y.toFixed(3)}
          r={i < lit ? 0.33 : 0.2}
          fill={i < lit ? '#ffb938' : '#fff'}
          opacity={i < lit ? 1 : 0.6}
          className={i < lit ? 'lit' : undefined}
          style={i < lit ? { animationRange: `cover ${18 + (i / lit) * 26}% cover ${22 + (i / lit) * 26}%` } : undefined}
        />
      ))}
    </svg>
  )
}
