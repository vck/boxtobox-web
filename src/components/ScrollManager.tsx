import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const NAV_OFFSET = 96

export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const id = decodeURIComponent(hash.slice(1))
        if (id === 'top') {
          window.scrollTo(0, 0)
          return
        }

        const target = document.getElementById(id)
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
          window.scrollTo({ top, behavior: 'smooth' })
          return
        }
      }

      window.scrollTo(0, 0)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
