import { Reveal } from './Reveal'

const steps = [
  {
    title: 'Autonomous data capture',
    aside: 'in the air',
    body: 'Sharabh autonomously plans and executes missions to capture high-resolution RGB, depth, multispectral and LiDAR data across the entire project area.',
  },
  {
    title: 'Per-tree intelligence',
    aside: 'every tree measured',
    body: 'Captured data is processed to measure individual trees — species, height, DBH and biomass — while developing allometric equations for native Indian tree species.',
  },
  {
    title: 'Audit-ready carbon reports',
    aside: 'CCTS & Verra',
    body: 'Our proprietary allometric models convert per-tree data into carbon estimates and generate standardised reports compatible with CCTS and Verra reporting requirements.',
  },
]

const sensors = ['RGB camera', 'Depth camera', 'Multispectral camera', 'LiDAR']

const features = [
  'Per-tree GPS',
  'Height',
  'DBH',
  'Crown segmentation',
  'Species',
  'Biomass',
  'Stocking index',
  'Canopy height & change detection',
  'NDVI / NDRE trends',
]

export function SolutionSection() {
  return (
    <section
      id="solution"
      className="relative scroll-mt-[6.25rem] border-t border-fg-on-paper/8 bg-paper-dim/60 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
            02 — The solution
          </p>
          <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.25rem)] font-semibold text-fg-on-paper">
            Sharabh — an autonomous drone that turns any plot into a verifiable carbon report.
          </h2>
        </Reveal>

        {/* Three stages on one rule, so the workflow is legible as a sequence
            before a word of it is read. */}
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[9px] hidden h-px bg-gradient-to-r from-leaf/25 via-leaf to-leaf/25 sm:block"
          />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 80}>
              {/* Stacked, the marker moves into a gutter of its own and the
                  text is indented past it. Left in the text column, the
                  connecting rule ran straight through the copy. */}
              <li className="relative pl-9 sm:pl-0">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[8px] top-[22px] h-[calc(100%+18px)] w-px bg-leaf/25 sm:hidden"
                  />
                )}
                <span className="absolute left-0 top-0 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-leaf/40 bg-paper-dim ring-4 ring-paper-dim sm:relative sm:left-auto sm:top-auto">
                  <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                </span>
                <p className="font-mono text-[11px] leading-relaxed tracking-[0.18em] text-fg-on-paper-muted uppercase sm:mt-5">
                  {String(i + 1).padStart(2, '0')} · {step.aside}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-fg-on-paper">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-on-paper-muted">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="mt-20 grid gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal>
            <article className="leaf-card flex h-full flex-col rounded-3xl border border-fg-on-paper/10 bg-paper-raised p-8">
              <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
                Sensors
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-fg-on-paper">
                What Sharabh carries
              </h3>
              <ul className="mt-6 space-y-3 border-t border-fg-on-paper/8 pt-6">
                {sensors.map((sensor) => (
                  <li key={sensor} className="flex gap-3 text-sm leading-relaxed text-fg-on-paper-muted">
                    <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                    {sensor}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={90}>
            <article className="leaf-card flex h-full flex-col rounded-3xl border border-fg-on-paper/10 bg-paper-raised p-8">
              <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
                Extracted features
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-fg-on-paper">
                What every report measures
              </h3>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-fg-on-paper/8 pt-6">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full border border-leaf/25 bg-leaf-soft px-3.5 py-1.5 text-sm text-fg-on-paper"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
