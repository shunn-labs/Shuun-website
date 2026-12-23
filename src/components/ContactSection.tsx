import { ArrowRightIcon } from './icons/Icons'
import { Photo } from './Photo'

const audiences = [
  'Carbon project developers',
  'Government forest departments (CAMPA)',
  'NGO / CSR plantation programmes',
]

export function ContactSection() {
  return (
    <section id="contact" className="bleed panel bg-forest text-white">
      <div className="wrap grid items-center gap-x-16 gap-y-12 py-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:py-20">
        <div>
          <h2 className="title-2">Tell us about the plantation you need verified.</h2>
          <p className="mt-6 max-w-lg text-lg text-white/85">
            Sharabh is still being built. We&apos;re lining up early partners to validate it on
            real plantations — from baseline surveys to multi-year monitoring.
          </p>
          <a href="mailto:contact@shunnlabs.com" className="btn btn-marigold mt-9 min-h-14 text-lg">
            contact@shunnlabs.com
            <ArrowRightIcon className="h-5 w-5" />
          </a>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-white/85">
            {audiences.map((audience) => (
              <li key={audience} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />
                {audience}
              </li>
            ))}
          </ul>
        </div>
        <Photo
          name="canopy"
          sizes="40rem"
          alt="Forest canopy seen from directly above."
          className="order-first mx-auto aspect-square w-full max-w-64 rounded-full object-cover ring-1 ring-marigold ring-offset-[1rem] ring-offset-forest lg:order-none lg:max-w-[25rem]"
        />
      </div>
    </section>
  )
}
