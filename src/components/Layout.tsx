import { Outlet } from 'react-router-dom'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { BackToTop } from './BackToTop'

export function Layout() {
  return (
    <div className="site">
      <Nav />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
