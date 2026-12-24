import { useState } from 'react'

const audiences = [
  {
    who: 'Carbon project developers',
    once: 'Baseline report — biomass, tree count, species, GPS-tagged plots and survival rate, designed for audits under Verra’s VM0047 method and CCTS.',
    ongoing:
      'Full-cycle measurement, reporting and verification — annual re-flights, growth tracking and survival monitoring.',
  },
  {
    who: 'Forest departments (CAMPA)',
    once: 'One-time precision mapping of a full compensatory afforestation (CAMPA) plantation.',
    ongoing:
      'Monthly site-level reports (survival, growth, geo-photos) bundled into a 3-year plantation management package.',
  },
  {
    who: 'NGO / CSR',
    once: 'Final plantation report for Ministry of Corporate Affairs (MCA) or donor compliance — survival %, count, biomass and geo-tagged proof.',
    ongoing: 'Re-monitoring of plantations — survival tracking against the 60–65% mandate.',
  },
]

export function OfferingsSection() {
  const [active, setActive] = useState(0)
  // Small screens: any number can be open, so opening one never moves another.
  const [opened, setOpened] = useState([0])
  const toggle = (i: number) =>
    setOpened((now) => (now.includes(i) ? now.filter((n) => n !== i) : [...now, i]))

  return (
    <section id="offerings" className="band">
      <div className="wrap grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:items-end">
        <h2 className="title-2 rise">
          Per-tree data, delivered once or across the full project cycle.
        </h2>
        <p className="text-lg text-muted">
          The services we&apos;re building, by type of customer.
        </p>
      </div>

      {/* Point at who you are; click, tap and keyboard focus work too. On small screens each one opens on tap. */}
      <ul className="wrap relative mt-14 lg:mt-20 lg:min-h-[25rem]">
        {audiences.map((a, i) => {
          const chosen = i === active
          const open = opened.includes(i)
          return (
            <li key={a.who} className="border-t border-line lg:w-[46%]">
              <h3>
                <button
                  type="button"
                  aria-expanded={chosen}
                  aria-controls={`offer-${i}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`title-3 group hidden w-full cursor-pointer items-center gap-5 py-8 text-left transition-colors lg:flex ${
                    chosen ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 rounded-full border-2 border-moss transition-all ${
                      chosen ? 'bg-marigold' : 'scale-75 group-hover:scale-100'
                    }`}
                  />
                  {a.who}
                </button>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`offer-${i}`}
                  onClick={() => toggle(i)}
                  className="title-3 flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left lg:hidden"
                >
                  {a.who}
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className={`h-6 w-6 shrink-0 text-moss transition-transform ${open ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>
              <div
                id={`offer-${i}`}
                className={`gap-6 pb-7 lg:absolute lg:inset-y-0 lg:right-[clamp(1.25rem,3.5vw,3rem)] lg:w-[46%] lg:content-center lg:gap-9 lg:pb-0 ${open ? 'grid' : 'hidden'} ${
                  chosen ? 'lg:grid' : 'lg:hidden'
                }`}
              >
                <div>
                  <h4 className="text-moss">One-time survey and report</h4>
                  <p className="mt-1.5 lg:text-xl lg:leading-normal">{a.once}</p>
                </div>
                <div>
                  <h4 className="text-moss">Subscription management</h4>
                  <p className="mt-1.5 lg:text-xl lg:leading-normal">{a.ongoing}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="bleed panel mt-10 grid gap-x-12 gap-y-5 inset-l bg-forest py-8 pr-7 text-white sm:py-10 lg:mt-16 lg:grid-cols-2 lg:items-end lg:py-14 lg:pr-14">
        <h3 className="title-2">Platform-as-a-Service</h3>
        <p className="max-w-xl text-lg text-white/85">
          Organisations with their own drone hardware will be able to license our software platform to generate
          reports independently, using our per-tree and allometric data models.
        </p>
      </div>
    </section>
  )
}
