import { useId, useState, type PointerEvent } from 'react'

const RADIUS = 100
const PATCH = 24

/** Repeatable, so the plot is the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Where saplings have failed: x, y, spread. */
const FAILED = [
  [42, -34, 30],
  [-48, 44, 25],
  [18, 66, 16],
]

function plant() {
  const random = seeded(11)
  const trees: { x: number; y: number; alive: boolean }[] = []
  for (let row = -12; row <= 12; row++) {
    for (let col = -12; col <= 12; col++) {
      const x = (col + (row % 2 ? 0.5 : 0)) * 8.4 + (random() - 0.5) * 2.4
      const y = row * 7.8 + (random() - 0.5) * 2.4
      const luck = random()
      if (Math.hypot(x, y) > RADIUS - 4) continue
      const loss = FAILED.reduce(
        (sum, [fx, fy, spread]) => sum + 0.95 * Math.exp(-(((x - fx) ** 2 + (y - fy) ** 2) / spread ** 2)),
        0.05,
      )
      trees.push({ x, y, alive: luck > loss })
    }
  }
  return trees
}

const trees = plant()
const share = (list: typeof trees) =>
  Math.round((list.filter((tree) => tree.alive).length / list.length) * 100)

// Built once: moving the patch only moves the clip over them.
const unseen = trees.map((tree, i) => <circle key={i} cx={tree.x} cy={tree.y} r="1.7" fill="#c3c8b6" />)
const seen = trees.map((tree, i) =>
  tree.alive ? (
    <circle key={i} cx={tree.x} cy={tree.y} r="2.9" fill="#2e6b45" />
  ) : (
    <circle key={i} cx={tree.x} cy={tree.y} r="2.1" fill="#fff" stroke="#b4540a" strokeWidth="1.1" />
  ),
)

const SPOTS = [
  [-32, -42],
  [44, -34],
  [56, 34],
  [-46, 42],
  [0, 8],
]

/** The case for counting every tree: survey one patch, and the answer depends on where you stand. */
export function PlotSample() {
  const clip = useId()
  const [spot, setSpot] = useState(0)
  const [at, setAt] = useState(SPOTS[0])
  const [all, setAll] = useState(false)

  const patch = trees.filter((tree) => Math.hypot(tree.x - at[0], tree.y - at[1]) <= PATCH)
  const counted = all ? trees : patch

  function point(e: PointerEvent<SVGSVGElement>) {
    if (all && e.type === 'pointermove') return
    const box = e.currentTarget.getBoundingClientRect()
    let x = ((e.clientX - box.left) / box.width - 0.5) * 2 * (RADIUS + 3)
    let y = ((e.clientY - box.top) / box.height - 0.5) * 2 * (RADIUS + 3)
    const pull = Math.min(1, (RADIUS - PATCH) / Math.max(1, Math.hypot(x, y)))
    x *= pull
    y *= pull
    setAll(false)
    setAt([x, y])
  }

  function next() {
    const following = (spot + 1) % SPOTS.length
    setSpot(following)
    setAt(SPOTS[following])
    setAll(false)
  }

  const circle = {
    cx: all ? 0 : at[0],
    cy: all ? 0 : at[1],
    r: all ? RADIUS + 1 : PATCH,
    className: 'plot-patch',
  }

  return (
    <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div>
        <h3 className="title-2">Survey one patch. Now try another.</h3>
        <p className="mt-5 max-w-md text-lg text-muted">
          Ground surveys check a few patches and assume the rest match. Move the circle across this
          simulated plot and see how many trees survived.
        </p>
        <div aria-live="polite" className="mt-8">
          <p className="figure text-moss lg:text-[clamp(4.5rem,6.5vw,6rem)]">{share(counted)}%</p>
          <p className="mt-4 text-lg">
            {all
              ? `survived. All ${trees.length} trees counted, so there is only one answer.`
              : `survived, going by the ${patch.length} trees in this patch.`}
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={() => setAll(true)} className="btn btn-marigold cursor-pointer">
            Count every tree
          </button>
          <button type="button" onClick={next} className="btn btn-line cursor-pointer">
            Try another patch
          </button>
        </div>
      </div>

      <div>
        <svg
          viewBox={`${-RADIUS - 3} ${-RADIUS - 3} ${(RADIUS + 3) * 2} ${(RADIUS + 3) * 2}`}
          role="img"
          aria-label={`A simulated round plot of ${trees.length} trees. Trees that died are clustered in a few areas.`}
          onPointerMove={point}
          onPointerDown={point}
          className="mx-auto w-full max-w-[36rem] touch-pan-y"
        >
          <defs>
            <clipPath id={clip}>
              <circle {...circle} />
            </clipPath>
          </defs>
          {unseen}
          <g clipPath={`url(#${clip})`}>
            <rect x="-103" y="-103" width="206" height="206" fill="#fcfcf7" />
            {seen}
          </g>
          <circle {...circle} fill="none" stroke="#ffb938" strokeWidth="1.6" />
        </svg>
        <ul className="mt-5 flex justify-center gap-6 text-[0.9375rem] text-muted">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-moss" />
            Alive
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-full border-2 border-[#b4540a] bg-white" />
            Dead
          </li>
        </ul>
      </div>
    </div>
  )
}
