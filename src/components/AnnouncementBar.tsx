import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, CloseIcon } from './icons/Icons'

/** Sits above the header and scrolls away with the page. */
export function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <aside
      aria-label="Announcement"
      className="relative flex min-h-11 items-center justify-center gap-x-3 bg-forest pr-11 pl-3 text-sm text-white sm:gap-x-5 sm:px-12 sm:text-[0.9375rem]"
    >
      <p>
        <span className="hidden md:inline">
          2 letters of intent signed: Rourkela Forest Division and SWATI
        </span>
        <span className="md:hidden">2 letters of intent signed</span>
      </p>
      <Link
        to="/#contact"
        className="inline-flex items-center gap-1.5 py-2 whitespace-nowrap text-marigold underline-offset-4 hover:underline"
      >
        Get in touch
        <ArrowRightIcon className="hidden h-4 w-4 sm:block" />
      </Link>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-1 grid h-11 w-11 place-items-center text-white/75 hover:text-white"
      >
        <CloseIcon className="h-4 w-4" />
      </button>
    </aside>
  )
}
