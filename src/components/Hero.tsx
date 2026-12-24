import { Link } from 'react-router-dom'
import { ArrowRightIcon } from './icons/Icons'
import { HeroFlight } from './HeroFlight'

const RECOGNITION = [
  { name: 'DPIIT', status: 'recognised' },
  { name: 'Startup Odisha', status: 'recognised' },
  { name: 'MeitY', status: 'grant received' },
  { name: 'NIT Rourkela', status: 'incubated' },
]

const PROOF = [
  { value: 'Per-tree', label: 'Built to measure species, height, trunk width and biomass' },
  { value: 'CCTS & Verra', label: 'India’s carbon market and the global standard we are building for' },
  { value: '2 letters of intent', label: 'Signed with Rourkela Forest Division and the NGO SWATI' },
]

export function Hero() {
  return (
    <section id="top">
      <div className="bleed panel relative flex min-h-[calc(100svh-7.75rem)] flex-col bg-forest text-white">
        <HeroFlight />

        <div className="wrap relative flex flex-1 flex-col justify-end pt-28 pb-8 sm:pt-32 lg:pb-14">
          <ul
            data-hero-text
            aria-label="Recognition"
            className="mb-5 grid w-fit grid-cols-[auto_auto] gap-y-3 rounded-2xl bg-card py-3.5 text-ink lg:grid-cols-[repeat(4,auto)] lg:mb-8"
          >
            {RECOGNITION.map(({ name, status }) => (
              <li key={name} className="flex items-center gap-2 border-line px-2.5 even:border-l sm:gap-3 sm:px-5 lg:not-first:border-l">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-marigold max-[22rem]:hidden sm:h-9 sm:w-9">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4 sm:h-5 sm:w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="leading-tight whitespace-nowrap">
                  <span className="block font-medium sm:text-lg sm:leading-tight">{name}</span>{' '}
                  <span className="block text-[0.9375rem] text-muted">{status}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />
            Still being built. First drone flying.
          </p>
          <h1 className="title-1 mt-5">
            <span className="block">Every tree, measured.</span>
            <span className="block">Every carbon credit, verifiable.</span>
          </h1>
          <div className="mt-6 grid gap-x-12 gap-y-6 sm:mt-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <p className="max-w-2xl text-white/90 sm:text-lg lg:text-xl">
              We&apos;re building Sharabh, an autonomous drone to turn any plot into a verifiable
              carbon report: affordable, accurate digital measurement, reporting and verification
              (dMRV) for carbon projects, forest departments and plantation programmes.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Link to="/#solution" className="btn btn-marigold max-sm:px-4">
                See how it works
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link to="/invest" className="btn btn-glass max-sm:px-4">
                Invest in us
              </Link>
            </div>
          </div>
        </div>
      </div>

      <dl className="wrap grid gap-8 py-12 sm:grid-cols-3 sm:gap-0 lg:py-14">
        {PROOF.map((item, i) => (
          <div key={item.value} className={i ? 'sm:border-l sm:border-line sm:pl-8' : 'sm:pr-8'}>
            <dt className="title-3">{item.value}</dt>
            <dd className="mt-1.5 max-w-64 text-muted">{item.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
