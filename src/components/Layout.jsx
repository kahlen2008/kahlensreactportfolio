import { useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

/**
 * Shared layout for every route: navbar on top, footer at the bottom,
 * and the current page rendered in between by <Outlet />.
 */
export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // The home page has its own dark "portal" theme, scoped to body.home in home.css
  // useLayoutEffect so the class is on the body before the page paints and
  // before the home intro's animations read its colours
  useLayoutEffect(() => {
    document.body.classList.toggle('home', isHome)
  }, [isHome])

  // A new page should start at the top, like a normal page load would,
  // unless the URL points at a section, e.g. /projects#github-repos
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (!target) {
      window.scrollTo(0, 0)
      return
    }
    // Fonts and icons that finish loading later make the page taller above the
    // target, so scroll again once they're in to land in the right place.
    let cancelled = false
    const scroll = () => !cancelled && target.scrollIntoView()
    scroll()
    document.fonts?.ready.then(scroll)
    if (document.readyState !== 'complete') window.addEventListener('load', scroll, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', scroll)
    }
  }, [pathname])

  // Fade sections in as they scroll into view (the .reveal class in style.css).
  // Runs again on every route change so the new page's sections are observed.
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active')
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -50px 0px' },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <Navbar />
      <main className={isHome ? 'page page--home' : 'page'}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
