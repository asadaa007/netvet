import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'
import { MobileActionBar } from './MobileActionBar'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only z-[60] bg-heritage-700 px-4 py-2 font-semibold text-parchment-50 focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      {/* Spacer so the fixed mobile action bar never overlaps footer content. */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <MobileActionBar />
    </div>
  )
}
