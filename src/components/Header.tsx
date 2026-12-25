import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navItems } from '../data/nav'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { CloseIcon, MenuIcon } from './icons/Icons'

/** The section currently under the header, as its nav link, e.g. "/#team". */
function useCurrentSection() {
  const { pathname } = useLocation()
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const update = () => {
      let found = ''
      for (const { to } of navItems) {
        const section = document.getElementById(to.split('#')[1])
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) found = to
      }
      setCurrent(found)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  return current
}

export function Header() {
  const current = useCurrentSection()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useLockBodyScroll(open)

  useEffect(() => {
    // The menu only exists below lg; leaving it open across a resize would
    // keep the page scroll-locked with nothing on screen to close.
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => desktop.matches && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-8">
        <Link to="/" onClick={close} className="shrink-0">
          <img src="/logo.png" alt="Shunn Labs" width={593} height={192} className="h-11 w-auto" />
        </Link>

        <div className="hidden h-full items-center gap-8 lg:flex xl:gap-10">
          <nav aria-label="Primary" className="h-full">
            <ul className="flex h-full gap-8 xl:gap-10">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={current === item.to ? 'location' : undefined}
                    className="nav-link flex h-full items-center"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link to="/apps" className="nav-link flex h-full items-center">
            Apps
          </Link>
          <Link to="/invest" className="btn btn-forest min-h-11">
            Invest in us
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2.5 grid h-11 w-11 place-items-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="wrap absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper pt-2 pb-16 lg:hidden"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-line">
                <Link to={item.to} onClick={close} className="title-3 block py-4">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-b border-line">
              <Link to="/apps" onClick={close} className="title-3 block py-4">
                Apps
              </Link>
            </li>
          </ul>
          <Link to="/invest" onClick={close} className="btn btn-forest mt-8 w-full">
            Invest in us
          </Link>
        </div>
      )}
      <div aria-hidden="true" className="progress absolute inset-x-0 bottom-0 h-0.5 bg-moss" />
    </header>
  )
}
