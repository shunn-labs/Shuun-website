import { Reveal } from './Reveal'

const scale = [
  { value: '158 / 773', label: 'ARR projects in the Berkeley Carbon Trading database that have issued credits' },
  { value: '8', label: 'approved offset methodologies in India’s CCTS — mangrove ARR is the only forestry one' },
]

const problems = [
  {
    index: '01',
    title: 'Most ARR projects never reach credit issuance',
    body: 'Of the 773 ARR projects listed in the Berkeley Carbon Trading database, only 158 have issued credits.',
  },
  {
    index: '02',
    title: 'Satellite monitoring breaks down at small scale',
    body: 'Area-based satellite monitoring becomes noisy and unreliable for small or scattered plantations, with poor correlation to actual ground-level biomass.',
  },
  {
    index: '03',
    title: 'India’s missing ARR methodology',
    body: 'India’s CCTS currently has only 8 approved offset methodologies, with mangrove ARR as the sole forestry option.',
  },
  {
    index: '04',
    title: 'Ground surveys can’t keep up',
    body: 'Manual field surveys for large plantations (CAMPA, CSR, estate) take weeks, cover a fraction of the area, and rely on sampling — leaving most of the plot unverified between visits.',
  },
]

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative scroll-mt-[6.25rem] border-t border-fg-on-paper/8 bg-paper py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
                01 — The problem
              </p>
              <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.25rem)] font-semibold text-fg-on-paper">
                Restoration funding is stuck on bad data.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-fg-on-paper-muted">
                The environment is degrading faster than we can restore it — and India&apos;s
                restoration funding pipeline is held back by data that can&apos;t be verified.
              </p>

              <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {scale.map((item) => (
                  <div key={item.value}>
                    <dt className="font-display text-4xl font-semibold text-leaf">{item.value}</dt>
                    <dd className="mt-1.5 max-w-[18rem] font-mono text-[11px] leading-relaxed tracking-wide text-fg-on-paper-muted uppercase">
                      {item.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="grid gap-5">
            {problems.map((problem, i) => (
              <Reveal key={problem.title} delay={i * 100}>
                <article className="leaf-card h-full rounded-3xl border border-fg-on-paper/10 bg-paper-raised p-8 sm:p-10">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-fg-on-paper-muted">
                    {problem.index}
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-fg-on-paper">{problem.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-fg-on-paper-muted">
                    {problem.body}
                  </p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={400}>
              <p className="rounded-3xl border border-leaf/25 bg-leaf-soft px-8 py-6 text-base font-medium leading-relaxed text-fg-on-paper sm:px-10">
                This is the wedge: an affordable, accurate per-tree dMRV tool for the carbon
                credit market.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
