import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-pill focus:bg-accent focus:px-5 focus:py-3 focus:font-sans focus:text-button focus:font-bold focus:uppercase focus:text-night"
      >
        Lompat ke konten
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
