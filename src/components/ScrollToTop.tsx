import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * React Router leaves the scroll position alone on navigation. Go to the
 * section named in the hash if there is one, otherwise to the top.
 */
export function ScrollToTop() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}
