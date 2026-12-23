import { Link } from 'react-router-dom'
import { navItems } from '../data/nav'

const links = [...navItems, { label: 'Apps', to: '/apps' }, { label: 'Invest in us', to: '/invest' }]

/** Attribution these Creative Commons licences require. Photos were cropped and resized. */
const credits = [
  {
    text: 'Plantation hills: Jens Lallensack, CC BY 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:Coffee_and_Eucalyptus_plantations_Esp%C3%ADrito_Santo.jpg',
  },
  {
    text: 'Eroded soil: Thamizhpparithi Maari, CC BY-SA 3.0',
    href: 'https://commons.wikimedia.org/wiki/File:%22Soil_Erosion_in_Salem%22.jpg',
  },
  {
    text: 'Seedlings: Delonix, CC BY-SA 4.0',
    href: 'https://commons.wikimedia.org/wiki/File:Aphanamixis_polystachya_seedlings.jpg',
  },
]

export function Footer() {
  return (
    <footer>
      <div className="wrap py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Link to="/" className="inline-block">
              <img
                src="/logo.png"
                alt="Shunn Labs"
                width={593}
                height={192}
                loading="lazy"
                className="h-16 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-muted">
              Environment restoration using robotics and AI — per-tree dMRV for the carbon credit
              market.
            </p>
          </div>
          <nav aria-label="Footer" className="max-w-md">
            <ul className="flex flex-wrap gap-x-7 md:justify-end">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block py-2 transition-colors hover:text-moss"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[0.9375rem] text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Shunn Labs Pvt Ltd · DPIIT &amp; Startup Odisha recognised ·
            Incubated at FTBI, NIT Rourkela
          </p>
          <p>shunnlabs.com</p>
        </div>
        <details className="mt-3 text-[0.9375rem] text-muted">
          <summary className="w-fit cursor-pointer py-1">Photo credits</summary>
          <ul className="mt-1 space-y-1">
            {credits.map((credit) => (
              <li key={credit.href}>
                <a
                  href={credit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ink"
                >
                  {credit.text}
                </a>{' '}
                (cropped and resized)
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
