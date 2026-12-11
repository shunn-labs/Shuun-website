import { Reveal } from './Reveal'

const offerings = [
  {
    title: 'One-time survey and report',
    items: [
      {
        who: 'Carbon project developers',
        what: 'Baseline report — biomass, tree count, species, GPS-tagged plots and survival rate, meeting VM0047 / CCTS audit-grade documentation.',
      },
      {
        who: 'Forest departments (CAMPA)',
        what: 'One-time precision mapping of a full compensatory afforestation plantation.',
      },
      {
        who: 'NGO / CSR',
        what: 'Final plantation report for MCA / donor compliance — survival %, count, biomass and geo-tagged proof.',
      },
    ],
  },
  {
    title: 'Subscription management',
    items: [
      {
        who: 'Carbon project developers',
        what: 'Full-cycle dMRV-as-a-service — annual re-flights, growth tracking and survival monitoring.',
      },
      {
        who: 'Forest departments (CAMPA)',
        what: 'Monthly site-level reports (survival, growth, geo-photos) bundled into a 3-year plantation management package.',
      },
      {
        who: 'NGO / CSR',
        what: 'Re-monitoring of plantations — survival tracking against the 60–65% mandate.',
      },
    ],
  },
]

export function OfferingsSection() {
  return (
    <section
      id="offerings"
      className="relative scroll-mt-[6.25rem] overflow-hidden border-t border-fg-on-paper/8 bg-leaf-soft/50 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 grid-field-light opacity-80" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
            03 — What we offer
          </p>
          <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.25rem)] font-semibold text-fg-on-paper">
            Per-tree data, delivered once or across the full project cycle.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-on-paper-muted">
            Built for carbon project developers, government forest departments and NGO / CSR
            plantation programmes.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {offerings.map((offering, i) => (
            <Reveal key={offering.title} delay={i * 90}>
              <article className="h-full rounded-3xl border border-leaf/20 bg-paper-raised p-8 sm:p-9">
                <span className="font-mono text-[11px] tracking-[0.18em] text-leaf">
                  {String.fromCharCode(65 + i)}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-fg-on-paper">{offering.title}</h3>
                <dl className="mt-6 divide-y divide-fg-on-paper/8 border-t border-fg-on-paper/8">
                  {offering.items.map((item) => (
                    <div key={item.who} className="py-5">
                      <dt className="font-mono text-[11px] tracking-wide text-fg-on-paper uppercase">
                        {item.who}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-fg-on-paper-muted">
                        {item.what}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-5 rounded-3xl border border-leaf/20 bg-paper-raised p-8 sm:p-9">
            <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
              Platform-as-a-Service
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-fg-on-paper-muted">
              Organisations with their own drone hardware can license our software platform to
              generate reports independently, using our per-tree and allometric data models.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
