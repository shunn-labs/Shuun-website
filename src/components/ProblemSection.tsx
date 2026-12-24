import { Photo } from './Photo'
import { PlotSample } from './PlotSample'
import { ProjectRings } from './ProjectRings'

const STATEMENT =
  'The environment is degrading faster than we can restore it — and India’s restoration funding pipeline is held back by data that can’t be verified.'

const LISTED = 773
const ISSUED = 158

const problems = [
  {
    title: 'Satellite monitoring breaks down at small scale',
    body: 'Area-based satellite monitoring becomes noisy and unreliable for small or scattered plantations, with poor correlation to actual ground-level biomass.',
  },
  {
    title: 'India’s new rules need tree data',
    body: 'Since September 2025, India’s Carbon Credit Trading Scheme (CCTS) has a tree-planting methodology for all non-wetland land (BM FR05.002). Projects using it have to show how much their tree biomass has grown.',
  },
  {
    title: 'Ground surveys can’t keep up',
    body: 'Manual field surveys for large government, CSR and estate plantations take weeks, cover a fraction of the area, and rely on sampling — leaving most of the plot unverified between visits.',
  },
]

export function ProblemSection() {
  const words = STATEMENT.split(' ')

  return (
    <section id="problem" className="border-t border-line">
      <div className="wrap band">
        <h2 className="title-1 rise max-w-5xl">
          Restoration funding is stuck on bad data.
        </h2>
        {/* Darkens word by word as it is scrolled through. */}
        <p className="read title-3 mt-10 max-w-3xl lg:ml-auto lg:mt-16">
          {words.map((word, i) => {
            const start = 14 + (i / words.length) * 26
            return (
              <span key={i} style={{ animationRange: `cover ${start}% cover ${start + 5}%` }}>
                {word}{' '}
              </span>
            )
          })}
        </p>
      </div>

      <div className="bleed panel relative bg-[#2a1f14] text-white">
        <Photo
          name="eroded-soil"
          alt="Bare red soil cut by erosion."
          className="zoom absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1b120a]/70"
        />
        <div className="wrap relative grid items-center gap-x-16 gap-y-12 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:py-16">
          <div>
            <p className="figure lg:text-[clamp(5rem,9vw,8.5rem)]">
              {ISSUED}
              <span className="text-white/60"> / {LISTED}</span>
            </p>
            <h3 className="title-3 mt-10">Most tree-planting carbon projects never earn a credit</h3>
            <p className="mt-3 max-w-md text-white/85">
              Of the {LISTED} afforestation, reforestation and revegetation (ARR) projects listed in
              the Berkeley Carbon Trading database, only {ISSUED} have issued credits.
            </p>
          </div>
          <ProjectRings total={LISTED} lit={ISSUED} className="mx-auto w-full max-w-[32rem]" />
        </div>
      </div>

      <div className="wrap pt-16 pb-[clamp(4rem,7vw,6.5rem)] lg:pt-24">
        <ul className="grid gap-10 lg:grid-cols-3 lg:gap-0">
          {problems.map((problem, i) => (
            <li key={problem.title} className={`rise ${i ? 'lg:border-l lg:border-line lg:pl-10' : ''} lg:pr-10`}>
              <h3 className="title-3">{problem.title}</h3>
              <p className="mt-4 text-muted">{problem.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-20 border-t border-line pt-16 lg:mt-24 lg:pt-20">
          <PlotSample />
        </div>
        <p className="title-2 rise mt-20 max-w-5xl leading-[1.08] text-moss lg:mt-28">
          We’re building what’s missing: an affordable, accurate per-tree dMRV tool for the carbon credit market.
        </p>
      </div>
    </section>
  )
}
