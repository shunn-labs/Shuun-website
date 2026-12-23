import type { ReactNode } from 'react'
import { CanopyScan } from './CanopyScan'
import { FlightPath } from './FlightPath'
import { LoopVideo } from './LoopVideo'
import { Photo } from './Photo'
import { SampleReport } from './SampleReport'

interface Step {
  title: string
  body: string
  media: ReactNode
  caption?: string
}

const cover = 'absolute inset-0 h-full w-full object-cover'

const steps: Step[] = [
  {
    title: 'Autonomous data capture',
    body: 'Sharabh is being built to plan and fly its own missions, capturing high-resolution RGB, depth, multispectral and LiDAR data across the entire project area.',
    caption: 'Our drone during a field test',
    media: <LoopVideo src="/videos/loops/takeoff.mp4" poster="/photos/takeoff.jpg" className={cover} />,
  },
  {
    title: 'Per-tree intelligence',
    body: 'Captured data will be processed to measure individual trees — species, height, trunk diameter (DBH) and biomass. The equations that turn tree size into carbon (allometric equations) are still being developed for native Indian species.',
    media: <CanopyScan />,
    caption: 'Illustration of crown segmentation',
  },
  {
    title: 'Audit-ready carbon reports',
    body: 'Our own allometric models will convert per-tree data into carbon estimates, in standardised reports designed for CCTS and Verra reporting requirements.',
    media: (
      <>
        <Photo name="stand" sizes="(min-width: 64rem) 60vw, 100vw" className={cover} />
        <div className="absolute inset-0 grid place-items-center bg-forest/25 p-4">
          <SampleReport />
        </div>
      </>
    ),
  },
]

/** Keep in step with "Where we are today" on the Invest page. */
const status = [
  {
    label: 'Working today',
    body: 'Our above-canopy drone, a photogrammetry pipeline, and a satellite baseline report with vegetation index.',
  },
  {
    label: 'Still being built',
    body: 'The below-canopy drone, allometric equations for native species, and the full per-tree report.',
  },
]

const sensors = ['RGB camera', 'Depth camera', 'Multispectral camera', 'LiDAR']

const SENSOR_SPOTS = ['top-[10%] left-0', 'top-[10%] right-0', 'bottom-[10%] left-0', 'right-0 bottom-[10%]']

const features = [
  'Per-tree GPS',
  'Height',
  'Trunk diameter (DBH)',
  'Crown segmentation',
  'Species',
  'Biomass',
  'Stocking index (tree density)',
  'Canopy height & change detection',
  'Plant health trends (NDVI / NDRE)',
]

export function SolutionSection() {
  return (
    <section id="solution">
      <div className="wrap pb-12 lg:pb-16">
        <h2 className="title-2 rise max-w-6xl">
          Sharabh — the autonomous drone we’re building to turn any plot into a verifiable carbon report.
        </h2>
        <dl className="mt-10 grid gap-x-14 gap-y-7 sm:grid-cols-2 lg:mt-14 lg:max-w-4xl">
          {status.map((item) => (
            <div key={item.label} className="border-t border-ink pt-4">
              <dt className="title-3">{item.label}</dt>
              <dd className="mt-2 text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>

      <FlightPath>
        <ol className="wrap grid gap-12 lg:grid-rows-3 lg:gap-0">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid items-center gap-7 sm:grid-cols-2 sm:gap-12 lg:min-h-[34rem] lg:gap-0"
            >
              <div className={`relative ${i % 2 ? '' : 'sm:order-last'}`}>
                <div className="panel relative mx-auto aspect-5/4 w-full max-w-[29rem] bg-forest">
                  {step.media}
                </div>
                {step.caption && (
                  <p className="mx-auto mt-3 max-w-[29rem] text-[0.9375rem] text-muted">
                    {/* Backed, so the flight line passes behind the words. */}
                    <span className="relative bg-paper pr-2">{step.caption}</span>
                  </p>
                )}
              </div>
              <div className={i % 2 ? 'lg:pl-16' : 'lg:pr-16'}>
                <h3 className="title-2">{step.title}</h3>
                <p className="mt-5 max-w-md text-lg text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </FlightPath>

      <div className="bleed panel mt-20 bg-forest text-white lg:mt-12">
        <div className="wrap grid gap-x-16 gap-y-16 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <h3 className="title-2">What Sharabh will carry</h3>
            {/* The drone inside a zero: the name शून्य means zero. */}
            <div className="relative mx-auto mt-10 aspect-square w-full max-w-[27rem]">
              <div
                aria-hidden="true"
                className="absolute inset-[9%] rounded-full bg-paper shadow-[0_0_0_1px_#ffb938,0_0_0_1.6rem_rgb(255_185_56/0.1)]"
              />
              <img
                src="/photos/sharabh.png"
                alt="Sharabh, our six-rotor drone."
                loading="lazy"
                className="absolute top-1/2 left-1/2 w-[66%] -translate-x-1/2 -translate-y-1/2"
              />
              <ul>
                {sensors.map((sensor, i) => (
                  <li
                    key={sensor}
                    className={`absolute rounded-full bg-marigold px-4 py-2 text-ink ${SENSOR_SPOTS[i]}`}
                  >
                    {sensor}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="title-2">What every report will measure</h3>
            <ul className="mt-8 grid grid-cols-2 gap-x-5 sm:mt-10 sm:gap-x-10">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="border-t border-white/20 py-3 leading-snug last:col-span-2 sm:py-3.5 sm:text-lg"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
