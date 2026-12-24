import { ArrowRightIcon } from "../components/icons/Icons";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const traction = [
  {
    figure: "Flying",
    title: "Working first-generation prototype",
    body: "Above-canopy drone flying, with a working photogrammetry pipeline. Our satellite baseline report is ready for customers. The below-canopy drone and native-species carbon equations are still being developed.",
  },
  {
    figure: "2 LOIs",
    title: "Signed letters of intent",
    body: "Signed with the Rourkela Forest Division and the NGO SWATI. A third, with the Nabarangpur Forest Division, is awaiting signature.",
  },
  {
    figure: "~2,000 ha",
    title: "A ~2,000 ha carbon project in discussion",
    body: "With the Aadivasi Welfare Foundation. Worth ₹1.2–1.6 crore in baseline reports if fully converted, at our planned ₹6,000–8,000 per hectare.",
  },
  {
    figure: "MeitY grant",
    title: "Grant, recognition & incubation",
    body: "Grant from the Ministry of Electronics & IT (MeitY). DPIIT-recognised startup, incubated at FTBI, NIT Rourkela.",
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

interface Phase {
  title: string;
  /** Months from the start of the plan. */
  from: number;
  to: number;
  openEnded?: boolean;
  when: string;
  points: string[];
}

const phases: Phase[] = [
  {
    title: "Build & validate",
    from: 0,
    to: 3,
    when: "Months 0–3",
    points: [
      "Develop core algorithms and dashboard.",
      "Collect drone data and validate results with real-world flights.",
    ],
  },
  {
    title: "Market entry & revenue proof",
    from: 0,
    to: 6,
    openEnded: true,
    when: "Parallel, months 0–6+",
    points: [
      "Work with NGOs and CSR projects.",
      "Provide tree count, survival and species data.",
      "Goal: 5–10 paying customers to prove product–market fit.",
    ],
  },
  {
    title: "Scale pilots & raise seed",
    from: 6,
    to: 12,
    when: "Months 6–12",
    points: [
      "Turn pilots into paid contracts.",
      "Use field data to improve per-tree accuracy.",
      "Raise the seed round.",
    ],
  },
  {
    title: "R&D",
    from: 12,
    to: 18,
    when: "Months 12–18, post-seed raise",
    points: [
      "Build a DGCA-certified drone and native-species ARR methodology.",
      "Validate allometric equations.",
      "Publish research, file patents, and submit methodology for CCTS / Verra approval.",
    ],
  },
];

const PLAN_MONTHS = 18;
const TICKS = [0, 3, 6, 12, 18];
const position = (month: number) => `${(month / PLAN_MONTHS) * 100}%`;

export function InvestPage() {
  useDocumentTitle("Invest — Shunn Labs");

  return (
    <main>
      <section className="wrap grid gap-10 pt-14 pb-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14 lg:pt-10">
        <div>
          <p className="flex items-center gap-2.5 text-moss">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-moss" />
            Raising our pre-seed round
          </p>
          <h1 className="title-1 mt-5">Invest in Shunn Labs</h1>
          <p className="mt-7 max-w-xl text-lg text-muted">
            We&apos;re building Sharabh — an autonomous drone and per-tree
            measurement, reporting and verification (dMRV) platform for the carbon credit market.
          </p>
          <a
            href="mailto:contact@shunnlabs.com?subject=Investing%20in%20Shunn%20Labs"
            className="btn btn-forest mt-9"
          >
            Talk to us
            <ArrowRightIcon className="h-5 w-5" />
          </a>
        </div>
        <img
          src="/photos/drone-sky.jpg"
          alt="Our six-rotor drone in flight against a grey sky."
          width={1920}
          height={900}
          className="mx-auto aspect-square w-[calc(100%-3rem)] max-w-[27rem] rounded-full object-cover object-[45%_50%] ring-1 ring-moss ring-offset-[1.25rem] ring-offset-paper"
        />
      </section>

      <section className="wrap band">
        <h2 className="title-2">Where we are today.</h2>
        <ul className="mt-10 border-t border-ink">
          {traction.map((item) => (
            <li
              key={item.title}
              className="grid gap-x-10 gap-y-2 border-b border-line py-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,1.4fr)] lg:items-baseline"
            >
              <p className="title-2 leading-none text-moss">
                {item.figure}
              </p>
              <h3 className="title-3">{item.title}</h3>
              <p className="text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bleed panel bg-forest text-white">
        <div className="wrap band">
          <h2 className="title-2">Partners and pipeline</h2>
          <ul className="mt-10 border-t border-white/20">
            {partners.map((partner) => (
              <li
                key={partner.name}
                className="grid gap-x-10 gap-y-2 border-b border-white/20 py-5 md:grid-cols-[minmax(0,1.3fr)_10rem_minmax(0,1.4fr)] md:items-center"
              >
                <div>
                  <h3 className="text-xl leading-tight">{partner.name}</h3>
                  <p className="text-white/70">{partner.type}</p>
                </div>
                <p>
                  <span
                    className={`inline-block rounded-full px-4 py-1 whitespace-nowrap ${
                      partner.signed
                        ? "bg-marigold text-ink"
                        : "border border-white/50"
                    }`}
                  >
                    {partner.status}
                  </span>
                </p>
                <p>{partner.scope}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap band">
        <h2 className="title-2">From prototype to platform.</h2>

        {/* Bars sit on a real month scale, so the overlap between
            phases is visible rather than described. */}
        <div aria-hidden="true" className="mt-12 hidden lg:block">
          <div className="relative space-y-2 py-4">
            {TICKS.map((month) => (
              <span
                key={month}
                className="absolute inset-y-0 w-px bg-line"
                style={{ left: position(month) }}
              />
            ))}
            {phases.map((phase) => (
              <div
                key={phase.title}
                className={`relative flex h-12 items-center rounded-full px-5 whitespace-nowrap text-white ${
                  phase.openEnded
                    ? "bg-linear-to-r from-moss from-85% to-moss/40"
                    : "bg-moss"
                }`}
                style={{
                  marginLeft: position(phase.from),
                  width: position(phase.to - phase.from),
                }}
              >
                {phase.title}
              </div>
            ))}
          </div>
          <div className="relative h-7 text-[0.9375rem] text-muted">
            {TICKS.map((month) => (
              <span
                key={month}
                className={`absolute whitespace-nowrap ${
                  month === PLAN_MONTHS
                    ? "-translate-x-full"
                    : month
                      ? "-translate-x-1/2"
                      : ""
                }`}
                style={{ left: position(month) }}
              >
                Month {month}
              </span>
            ))}
          </div>
        </div>

        <ol className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase) => (
            <li key={phase.title}>
              <h3 className="title-3">{phase.title}</h3>
              <p className="mt-1 text-moss">{phase.when}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-moss">
                {phase.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bleed panel bg-forest text-white">
        <div className="wrap flex flex-col items-start gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <h2 className="title-2">Interested in our pre-seed round?</h2>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Write to us and we&apos;ll set up a conversation with the team.
            </p>
          </div>
          <a
            href="mailto:contact@shunnlabs.com?subject=Investing%20in%20Shunn%20Labs"
            className="btn btn-marigold min-h-14 shrink-0 text-lg"
          >
            Talk to us
            <ArrowRightIcon className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
