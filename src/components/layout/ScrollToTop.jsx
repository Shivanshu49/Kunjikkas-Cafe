import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Resets scroll to top on every route change (respects hash links). */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    // Force an instant jump despite the global `scroll-behavior: smooth`.
    const root = document.documentElement
    const prev = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    root.style.scrollBehavior = prev
  }, [pathname, hash])

  return null
}
