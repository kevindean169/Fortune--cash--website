import { Outlet, useLocation } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ScrollToTop } from '@/components/ScrollToTop'
import { MobileBottomNav } from '@/components/MobileBottomNav'
import { WinnersTicker } from '@/components/WinnersTicker'
import { SeasonalSnowfall, SeasonalLights,SeasonalGroundSnow, SeasonalSantaBuried } from '@/components/SeasonalDecor'

export function RootLayout() {
  // login/register have no mobile bottom nav, so they need no space reserved for it
  const noBottomNav = ['/login', '/register'].includes(useLocation().pathname)

  return (
    <div className={`min-h-svh flex flex-col bg-background md:pb-0 ${noBottomNav ? '' : 'pb-16'}`}>
      <SeasonalSnowfall />
      <SeasonalSantaBuried noBottomNav={noBottomNav} />
      <SeasonalGroundSnow noBottomNav={noBottomNav} />
      <ScrollToTop />
      <WinnersTicker />
      <Navigation />
      {/* Outside the sticky header so the lights scroll away with the page */}
      <div className="relative z-10 h-0">
        <SeasonalLights />
      </div>

      <main className={`flex-1 ${noBottomNav ? 'max-md:flex max-md:flex-col max-md:*:flex-1' : ''}`}>
        <Outlet />
      </main>
      
      {/* Hide desktop footer on mobile */}
      <div className="hidden md:block">
        <Footer />
      </div>
      
      {/* Mobile custom bottom navigation */}
      <MobileBottomNav />
    </div>
  )
}
