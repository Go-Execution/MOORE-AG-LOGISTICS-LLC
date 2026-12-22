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
    let io = null
    const timer = setTimeout(() => {
      const els = Array.from(document.querySelectorAll('[data-reveal]'))
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reduce || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'))
        return
      }

      // Immediately reveal anything already within or near the viewport
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const inView = rect.top < window.innerHeight * 0.98 && rect.bottom > 0
        if (inView) {
          el.classList.add('is-visible')
        } else {
          el.classList.remove('is-visible')
        }
      })

      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              io.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
      )

      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) io.observe(el)
      })
    }, 16)

    return () => {
      clearTimeout(timer)
      if (io) io.disconnect()
    }
  }, [location.pathname])
}
