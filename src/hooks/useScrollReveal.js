import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/*
 * Scroll-reveal: re-runs on every route change so new [data-reveal]
 * elements on the incoming page get observed. Also resets any stale
 * is-visible classes left over from a previous page visit so
 * elements always animate in fresh on navigation.
 */
export default function useScrollReveal() {
  const location = useLocation()

  useEffect(() => {
    // Small delay so React has finished rendering the new page's DOM
    const timer = setTimeout(() => {
      const els = Array.from(document.querySelectorAll('[data-reveal]'))
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduce || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'))
        return
      }

      // Reset elements that aren't already in view so they re-animate
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const inView = rect.top < window.innerHeight && rect.bottom > 0
        if (!inView) el.classList.remove('is-visible')
      })

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              io.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
      )

      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) io.observe(el)
      })

      return () => io.disconnect()
    }, 80)

    return () => clearTimeout(timer)
  }, [location.pathname])
}
