import { Reveal } from "../components/Reveal";
import { ArrowRightIcon } from "../components/icons/Icons";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const traction = [
  {
    title: "Working first-generation product",
    body: "Above-canopy drone built and flying, with a working OpenDroneMap photogrammetry pipeline. Our Sentinel-2 baseline report and vegetation index are ready for customers. The below-canopy drone and native-species allometric equations are in R&D.",
  },
  {
    title: "Signed letters of intent",
    body: "Two signed LOIs: the Rourkela Forest Division for trial drone mapping, surveying and forest monitoring, and the NGO SWATI in Kandhamal for a field pilot. A third, with the Nabarangpur Forest Division, is awaiting signature.",
  },
  {
    title: "A ~2,000 ha carbon project in discussion",
    body: "In discussion with the Aadivasi Welfare Foundation on a drone baseline and dMRV for a ~2,000 ha carbon project. At our planned baseline price of ₹6,000–8,000 per hectare, that is worth ₹1.2–1.6 crore in baseline reports if fully converted.",
  },
  {
    title: "Grant, recognition & incubation",
    body: "₹3.5 lakh grant from the Ministry of Electronics & IT (MeitY). Shunn Labs Pvt Ltd is a DPIIT-recognised startup (Clean Tech), incubated at FTBI (Foundation for Technology & Business Incubation), NIT Rourkela, with office space there.",
  },
];

const partners = [
  {
    name: "Rourkela Forest Division (DFO)",
    type: "Government",
    status: "LOI signed",
    signed: true,
    scope: "Trial drone mapping, surveying and forest monitoring",
  },
  {
    name: "SWATI, Kandhamal",
    type: "NGO",
    status: "LOI signed",
    signed: true,
    scope: "Field pilot: drone mapping and plantation monitoring",
  },
  {
    name: "Nabarangpur Forest Division (DFO)",
    type: "Government",
    status: "LOI to be signed",
    signed: false,
    scope: "Per-tree survey and survival monitoring of plantations",
  },
  {
    name: "Aadivasi Welfare Foundation",
    type: "NGO",
    status: "In discussion",
    signed: false,
    scope: "~2,000 ha carbon project: drone baseline + dMRV",
  },
  {
    name: "Pahad, Bhubaneswar",
    type: "NGO",
    status: "In discussion",
    signed: false,
    scope: "Potential pilot on its plantation project",
  },
  {
    name: "SankalpTaru Foundation",
    type: "NGO (UNCCD-accredited)",
    status: "Idea validated",
    signed: false,
    scope: "Working on a similar approach",
  },
];

const phases = [
  {
    title: "Build & validate",
    when: "Months 0–3",
    points: [
      "Develop core algorithms and dashboard.",
      "Collect drone data and validate results with real-world flights.",
    ],
  },
  {
    title: "Market entry & revenue proof",
    when: "Parallel, months 0–6+",
    points: [
      "Work with NGOs and CSR projects.",
      "Provide tree count, survival and species data.",
      "Goal: 5–10 paying customers to prove product–market fit.",
    ],
  },
  {
    title: "R&D",
    when: "Months 12–18, post-seed raise",
    points: [
      "Build a DGCA-certified drone and native-species ARR methodology.",
      "Validate allometric equations.",
      "Publish research, file patents, and submit methodology for CCTS / Verra approval.",
    ],
  },
];

export function InvestPage() {
  useDocumentTitle("Invest — Shunn Labs");

  return (
    <main className="bg-paper">
      <section className="relative overflow-hidden bg-paper pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf animate-pulse-dot" />
              Raising our pre-seed round
            </p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] font-semibold text-fg-on-paper">
              Invest in Shunn Labs
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-on-paper-muted">
              We&apos;re building Sharabh — an autonomous drone and per-tree dMRV
              platform for the carbon credit market. The Rourkela Forest
              Division and the NGO SWATI have already signed letters of intent.
              If it looks like a fit, write to us.
            </p>
            <a
              href="mailto:000shuun@gmail.com?subject=Investing%20in%20Shunn%20Labs"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-leaf px-7 py-3.5 text-sm font-semibold text-leaf-ink transition-colors hover:bg-leaf-strong"
            >
              Talk to us
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-fg-on-paper/8 bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
              Traction
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold text-fg-on-paper sm:text-4xl">
              Where we are today.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2">
            {traction.map((item, i) => (
              <Reveal key={item.title} as="li" delay={i * 80}>
                <article className="leaf-card h-full rounded-3xl border border-fg-on-paper/10 bg-paper-raised p-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-fg-on-paper-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-fg-on-paper">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-on-paper-muted">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </ol>

          <Reveal>
            <h3 className="mt-16 text-xl font-semibold text-fg-on-paper">
              Partners and pipeline
            </h3>
            <ul className="mt-6 overflow-hidden rounded-3xl border border-fg-on-paper/10 bg-paper-raised">
              {partners.map((partner) => (
                <li
                  key={partner.name}
                  className="grid gap-x-6 gap-y-2 border-t border-fg-on-paper/8 px-6 py-5 first:border-t-0 sm:px-8 md:grid-cols-[minmax(0,1.3fr)_10rem_minmax(0,1.5fr)] md:items-center"
                >
                  <div>
                    <p className="font-semibold text-fg-on-paper">
                      {partner.name}
                    </p>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-fg-on-paper-muted uppercase">
                      {partner.type}
                    </p>
                  </div>
                  <p>
                    <span
                      className={
                        partner.signed
                          ? "inline-flex rounded-full bg-leaf px-3 py-1 text-xs font-semibold whitespace-nowrap text-leaf-ink"
                          : "inline-flex rounded-full border border-fg-on-paper/15 px-3 py-1 text-xs font-medium whitespace-nowrap text-fg-on-paper-muted"
                      }
                    >
                      {partner.status}
                    </span>
                  </p>
                  <p className="text-sm leading-relaxed text-fg-on-paper-muted">
                    {partner.scope}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-fg-on-paper/8 bg-paper-dim/60 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
              Business plan
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold text-fg-on-paper sm:text-4xl">
              From prototype to platform.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {phases.map((phase, i) => (
              <Reveal key={phase.title} as="li" delay={i * 90}>
                <article className="h-full rounded-3xl border border-fg-on-paper/10 bg-paper-raised p-8">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
                    Phase {i + 1} · {phase.when}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-fg-on-paper">
                    {phase.title}
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-fg-on-paper/8 pt-5">
                    {phase.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-relaxed text-fg-on-paper-muted"
                      >
                        <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-fg-on-paper/8 bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.18em] text-leaf uppercase">
              Demo
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold text-fg-on-paper sm:text-4xl">
              Early steps.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-on-paper-muted">
              Early footage from our work so far: vision models tested on
              captured frames and a first reporting dashboard. None of it is the
              finished system — Sharabh is still being built.
            </p>
            <video
              className="mt-10 w-full rounded-3xl border border-fg-on-paper/10 bg-[#050807] shadow-[0_40px_80px_-40px_rgba(11,20,16,0.45)]"
              controls
              playsInline
              preload="metadata"
              poster="/videos/demo-detection-poster.jpg"
            >
              <source src="/videos/demo-detection.mp4" type="video/mp4" />
              Your browser can&apos;t play this video.{" "}
              <a href="/videos/demo-detection.mp4">Download it instead.</a>
            </video>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
