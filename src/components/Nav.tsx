import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import BrandMark from './BrandMark'

const links = [
  { label: 'Cara Kerja', to: '/#cara-kerja' },
  { label: 'Booth', to: '/#booth' },
  { label: 'Acara', to: '/#acara' },
  { label: 'Investasi', to: '/#investasi' },
  { label: 'Skema', to: '/skema' },
  { label: 'Tentang', to: '/tentang' },
]

const sectionIds = ['cara-kerja', 'booth', 'acara', 'investasi', 'skema', 'kontak']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (pathname !== '/') {
        setActiveSection(null)
        return
      }

      const marker = window.scrollY + 140
      let current: string | null = null

      for (const id of sectionIds) {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) current = id
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 8) {
        current = 'kontak'
      }

      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 1024px)')
    const onMediaChange = () => {
      if (media.matches) setMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onMediaChange)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onMediaChange)
    }
  }, [menuOpen])

  const isActive = (to: string) => {
    if (to === '/skema') {
      return (
        pathname.startsWith('/skema') ||
        (pathname === '/' && activeSection === 'skema')
      )
    }
    if (to === '/tentang') return pathname === '/tentang'
    const hash = to.split('#')[1]
    return pathname === '/' && activeSection === hash
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-line/70 bg-night/90 backdrop-blur-md'
          : 'border-b border-transparent bg-night'
      }`}
    >
      <div className="mx-auto grid h-20 w-full max-w-shell grid-cols-[1fr_auto] items-center px-6 lg:h-24 lg:grid-cols-[1fr_auto] lg:px-10">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center justify-self-start no-underline"
          aria-label="boxtobox, beranda"
        >
          <BrandMark />
        </Link>

        <div className="flex items-center justify-self-end gap-8">
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Navigasi utama">
            {links.map((link) => {
              const active = isActive(link.to)

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 font-sans text-label font-bold uppercase no-underline transition-colors ${
                    active ? 'text-content' : 'text-muted hover:text-content'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          <Link
            to="/#kontak"
            className="hidden items-center rounded-pill bg-accent px-5 py-2.5 font-sans text-button font-bold uppercase text-night no-underline transition-transform duration-200 hover:scale-[1.04] lg:inline-flex xl:px-6"
          >
            Jadi mitra
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 justify-self-end rounded-full border border-line bg-transparent lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-content transition-transform duration-200 ${
                menuOpen ? 'translate-y-[3.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-content transition-transform duration-200 ${
                menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid overflow-hidden border-t bg-night transition-[grid-template-rows] duration-300 lg:hidden ${
          menuOpen ? 'grid-rows-[1fr] border-line/70' : 'grid-rows-[0fr] border-transparent'
        }`}
      >
        <nav className="min-h-0 overflow-hidden" aria-label="Navigasi mobile">
          <div className="flex flex-col px-6 py-4">
            {links.map((link) => {
              const active = isActive(link.to)

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-line/40 py-4 font-sans text-feature font-bold no-underline ${
                    active ? 'text-content' : 'text-muted'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full bg-accent transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              )
            })}
            <Link
              to="/#kontak"
              onClick={() => setMenuOpen(false)}
              className="mt-5 inline-flex items-center justify-center rounded-pill bg-accent px-6 py-3.5 font-sans text-button font-bold uppercase text-night no-underline"
            >
              Jadi mitra
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
