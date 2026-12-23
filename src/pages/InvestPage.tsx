import { ArrowRightIcon } from "../components/icons/Icons";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const traction = [
  {
    figure: "Flying",
    title: "Working first-generation prototype",
    body: "Above-canopy drone built and flying, with a working OpenDroneMap photogrammetry pipeline. Our Sentinel-2 baseline report and vegetation index are ready for customers. The below-canopy drone and native-species allometric equations are still being developed.",
  },
  {
    figure: "2 LOIs",
    title: "Signed letters of intent",
    body: "Two signed LOIs: the Rourkela Forest Division for trial drone mapping, surveying and forest monitoring, and the NGO SWATI in Kandhamal for a field pilot. A third, with the Nabarangpur Forest Division, is awaiting signature.",
  },
  {
    figure: "~2,000 ha",
    title: "A ~2,000 ha carbon project in discussion",
    body: "In discussion with the Aadivasi Welfare Foundation on a drone baseline and dMRV for a ~2,000 ha carbon project. At our planned baseline price of ₹6,000–8,000 per hectare, that is worth ₹1.2–1.6 crore in baseline reports if fully converted.",
  },
  {
    figure: "₹3.5 lakh",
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
            measurement, reporting and verification (dMRV) platform for the carbon credit market. The Rourkela Forest Division
            and the NGO SWATI have already signed letters of intent. If it looks
            like a fit, write to us.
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

        {/* Bars sit on a real month scale, so the overlap and the gap before
            R&D are visible rather than described. */}
        <div aria-hidden="true" className="mt-12 hidden md:block">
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

        <ol className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-12">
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
        <div className="wrap band">
          <div className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
          <div>
            <h2 className="title-2">Early steps.</h2>
            <p className="mt-5 text-lg leading-normal text-white/80">
              Early footage from our work so far: drone flights, a vision model
              tested on leaf images, sensors and a first dashboard. None of it
              is the finished system — Sharabh is still being built.
            </p>
          </div>
          <video
            className="aspect-video w-full rounded-2xl bg-black"
            controls
            playsInline
            preload="metadata"
            poster="/videos/early-steps-poster.jpg"
          >
            <source src="/videos/early-steps.mp4" type="video/mp4" />
            Your browser can&apos;t play this video.{" "}
            <a href="/videos/early-steps.mp4">Download it instead.</a>
          </video>
          </div>
        </div>
      </section>
    </main>
  );
}
