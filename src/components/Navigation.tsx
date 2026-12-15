import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import {
  Menu, X, Trophy, Ticket, Wallet, LayoutDashboard,
  ShieldCheck, Phone, ChevronDown, User, LogOut,
  FileText, ArrowLeft
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useTabManagement } from '@/context/TabManagementContext'
import { formatUsd } from '@/lib/currency'
import { SeasonalLogoAccent } from '@/components/SeasonalDecor'

const mainNav = [
  { id: 'lotteries', label: 'Lotteries', icon: <Ticket className="size-4" /> },
  { id: 'results', label: 'Results', icon: <Trophy className="size-4" /> },
  { id: 'about', label: 'About', icon: <FileText className="size-4" /> },
  { id: 'contact', label: 'Support', icon: <Phone className="size-4" /> },
  { id: 'terms', label: 'Terms & Conditions', icon: <FileText className="size-4" /> },
]

export function Navigation() {
  const { user, walletBalance, logout } = useAuth()
  const { isTabEnabled } = useTabManagement()
  const navigateHook = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const currentPath = location.pathname.substring(1) || ''

  const handleNavigate = () => {
    setMobileOpen(false)
    setProfileOpen(false)
  }

  const handleLogout = () => {
    logout()
    handleNavigate()
    navigateHook('/')
  }

  const handleBackToLobby = () => {
    // 0. Exit fullscreen if parent/browser triggered fullscreen
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {})
      }
    } catch (e) {}

    // 1. PostMessage to parent window (if loaded in iframe on moneytimeja.com or similar)
    // Moneytimeja specifically listens for `{ type: 'mt:closed' }` to call history.back()
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'mt:closed' }, '*')
        window.parent.postMessage({ type: 'BACK_TO_LOBBY', action: 'backToLobby' }, '*')
        window.parent.postMessage({ action: 'backToLobby' }, '*')
        window.parent.postMessage({ action: 'close' }, '*')
        window.parent.postMessage({ action: 'exit' }, '*')
        window.parent.postMessage('backToLobby', '*')
        window.parent.postMessage('closeGame', '*')
        window.parent.postMessage('close', '*')
        window.parent.postMessage(JSON.stringify({ type: 'mt:closed' }), '*')
        window.parent.postMessage(JSON.stringify({ type: 'BACK_TO_LOBBY', action: 'backToLobby' }), '*')
      }
    } catch (e) {}

    // 2. PostMessage to mobile app webviews (React Native, Android)
    try {
      if ((window as any).ReactNativeWebView) {
        ;(window as any).ReactNativeWebView.postMessage(JSON.stringify({ type: 'BACK_TO_LOBBY', action: 'backToLobby' }))
      }
    } catch (e) {}
    try {
      const android = (window as any).Android
      if (android) {
        if (typeof android.backToLobby === 'function') android.backToLobby()
        else if (typeof android.postMessage === 'function') {
          android.postMessage(JSON.stringify({ type: 'BACK_TO_LOBBY', action: 'backToLobby' }))
        }
      }
    } catch (e) {}

    // 3. If running inside an iframe on the web (e.g. moneytimeja.com), redirect the top window back to lobby
    if (window.self !== window.top) {
      try {
        const referrer = document.referrer
        if (referrer) {
          const url = new URL(referrer)
          window.top!.location.href = `${url.origin}/`
          return
        }
      } catch (e) {}

      try {
        window.top!.location.href = 'https://moneytimeja.com/'
        return
      } catch (e) {}

      // Anchor click with target="_top" as browser-allowed breakout
      try {
        const a = document.createElement('a')
        a.href = 'https://moneytimeja.com/'
        a.target = '_top'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        return
      } catch (e) {}

      // When inside an iframe, NEVER navigate to raw JSON endpoint
      return
    }

    // 4. Standalone native app URL redirect (only when NOT in an iframe)
    const baseUrl = (import.meta.env.VITE_API_URL || 'https://ja.fortunescash.com').replace(/\/$/, '')
    window.location.href = `${baseUrl}/api/back-to-lobby`
  }

  const filteredMainNav = mainNav.filter(item => {
    if (item.id === 'results') return isTabEnabled('results')
    return true
  })

  const mobileNavItems = [
    { id: 'lotteries', label: 'Lotteries', icon: <Ticket className="size-4" /> },
    { id: 'results', label: 'Results', icon: <Trophy className="size-4" />, hide: !isTabEnabled('results') },
    ...(user ? [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="size-4" /> },
      { id: 'tickets', label: 'My Tickets', icon: <Ticket className="size-4" />, hide: !isTabEnabled('purchased') },
      { id: 'winnings', label: 'My Winnings', icon: <Trophy className="size-4" />, hide: !isTabEnabled('winnings') },
    ] : []),
    { id: 'about', label: 'About', icon: <FileText className="size-4" /> },
    ...(user ? [
      { id: 'profile', label: 'My Profile', icon: <User className="size-4" /> },
      { id: 'wallet', label: 'Wallet', icon: <Wallet className="size-4" /> },
      { id: 'transactions', label: 'Transactions', icon: <FileText className="size-4" />, hide: !isTabEnabled('transaction') },
    ] : []),
    { id: 'responsible-gaming', label: 'Responsible Gaming', icon: <ShieldCheck className="size-4" /> },
    { id: 'contact', label: 'Support', icon: <Phone className="size-4" /> },
    { id: 'terms', label: 'Terms & Conditions', icon: <FileText className="size-4" /> },
  ].filter(item => !item.hide)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left section: Back Button & Logo */}
          <div className="flex items-center gap-1 sm:gap-3">
            {currentPath !== '' && (
              <Button
                variant="ghost"
                onClick={() => navigateHook(-1)}
                className="group flex items-center gap-1.5 size-7 p-0 md:w-auto md:h-8 md:px-3 -ml-1 sm:-ml-3 mr-2 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm text-zinc-200 hover:text-primary hover:border-primary/50 hover:bg-white/15 transition-all"
                aria-label="Go back"
                title="Go back"
              >
                <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
                <span className="hidden md:inline font-bold text-sm tracking-wide">Back</span>
              </Button>
            )}

            {/* Logo */}
            <Link
              to="/"
              onClick={handleNavigate}
              className="relative flex items-center group"
            >
              <SeasonalLogoAccent />
              <img src="/favicon.png" alt="Fortune Logo" className="h-10 sm:h-12 w-auto object-contain drop-shadow-[0_0_15px_rgba(224,172,44,0.3)] group-hover:scale-105 transition-transform" style={{ mixBlendMode: 'screen' }} />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0">

            {filteredMainNav.map(item => (
              <Link
                key={item.id}
                to={`/${item.id}`}
                onClick={handleNavigate}
                className={`rounded-md px-2 lg:px-3 py-2 text-xs lg:text-sm font-medium whitespace-nowrap transition-colors hover:text-primary ${currentPath === item.id
                  ? 'text-primary'
                  : 'text-foreground/90'
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            {user ? (
              <>
                <Link to="/wallet" onClick={handleNavigate}>
                  <div className="flex items-center gap-1.5 lg:gap-2 rounded-full border-2 bg-[#050505] p-1 pr-3 lg:pr-4 transition-all border-primary/70 hover:border-primary hover:shadow-[0_0_10px_rgba(224,172,44,0.15)]">
                    <div className="size-6 lg:size-7 rounded-full border border-primary/50 bg-[#1a150c] flex items-center justify-center shrink-0">
                      <Wallet className="size-3.5 lg:size-4 text-primary" />
                    </div>
                    <span className="text-foreground font-bold tracking-wide text-xs lg:text-sm whitespace-nowrap">
                      {formatUsd(walletBalance)}
                    </span>
                  </div>
                </Link>

                {/* User Profile Dropdown */}
                <div className="relative" onMouseLeave={() => setProfileOpen(false)}>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(prev => !prev)}
                    onMouseEnter={() => setProfileOpen(true)}
                    className={`flex items-center gap-2 rounded-full py-1.5 px-2 lg:px-3 transition-colors ${['profile', 'dashboard'].includes(currentPath)
                      ? 'bg-primary/10 text-primary'
                      : 'hover:bg-white/5 text-foreground/90 hover:text-primary'
                      }`}
                  >
                    <div className="size-6 lg:size-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                      <User className="size-3.5 lg:size-4 text-primary" />
                    </div>
                    <span className="text-xs lg:text-sm font-bold tracking-wide max-w-[90px] lg:max-w-none truncate">{user.username}</span>
                    <ChevronDown className={`size-3.5 opacity-70 transition-transform shrink-0 ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {profileOpen && (
                    <div className="absolute top-full right-0 pt-2 z-50">
                      <div className="w-56 rounded-2xl border border-[#c5a059]/30 bg-[#0a0a0a] shadow-2xl animate-in fade-in-0 zoom-in-95 overflow-hidden">
                        <div className="p-4 border-b border-[#c5a059]/20 bg-gradient-to-br from-[#1a150c] to-transparent">
                          <p className="text-sm font-extrabold text-white tracking-wide">{user.username}</p>
                          {user.email && <p className="text-xs text-muted-foreground mt-0.5">{user.email}</p>}
                        </div>
                        <div className="p-2 space-y-1">
                          <Link to="/dashboard" onClick={handleNavigate} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[#c5a059]/10 hover:text-white ${currentPath === 'dashboard' ? 'bg-[#c5a059]/15 text-white' : 'text-muted-foreground'
                            }`}>
                            <LayoutDashboard className={`size-4 ${currentPath === 'dashboard' ? 'text-[#c5a059]' : ''}`} /> Dashboard
                          </Link>
                          <Link to="/profile" onClick={handleNavigate} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[#c5a059]/10 hover:text-white ${currentPath === 'profile' ? 'bg-[#c5a059]/15 text-white' : 'text-muted-foreground'
                            }`}>
                            <User className={`size-4 ${currentPath === 'profile' ? 'text-[#c5a059]' : ''}`} /> Personal Details
                          </Link>
                        </div>
                        <div className="p-2 border-t border-[#c5a059]/20">
                          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors">
                            <LogOut className="size-4" /> Logout
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" onClick={handleNavigate}>
                  <Button variant="ghost" size="sm" className="text-foreground/90 font-semibold hover:text-primary hover:bg-transparent transition-colors">
                    Log In
                  </Button>
                </Link>
                <Link to="/register" onClick={handleNavigate}>
                  <Button size="sm" className="gold-gradient text-fortune-navy font-bold hover:opacity-90 gold-glow">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToLobby}
              className="border-2 border-primary bg-[#050505] text-primary hover:text-white hover:border-primary hover:shadow-[0_0_10px_rgba(224,172,44,0.15)] hover:bg-primary/10 font-bold transition-all text-[11px] sm:text-xs px-2 sm:px-3 h-8 rounded-lg whitespace-nowrap"
            >
              Back to Lobby
            </Button>

            {user && (
              <Link to="/wallet" onClick={handleNavigate}>
                <div className="flex items-center gap-1.5 rounded-full border-2 bg-[#050505] p-0.5 pr-2.5 transition-all border-primary/70 hover:border-primary hover:shadow-[0_0_10px_rgba(224,172,44,0.15)] h-8">
                  <div className="size-6 rounded-full border border-primary/50 bg-[#1a150c] flex items-center justify-center">
                    <Wallet className="size-3 text-primary" />
                  </div>
                  <span className="text-foreground font-bold tracking-wide text-xs">
                    {formatUsd(walletBalance)}
                  </span>
                </div>
              </Link>
            )}

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-fortune-card border-border p-0" showCloseButton={false}>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-4 border-b border-border">
                    <span className="relative inline-flex">
                      <SeasonalLogoAccent fit />
                      <img src="/favicon.png" alt="Fortune Logo" className="h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(224,172,44,0.3)]" style={{ mixBlendMode: 'screen' }} />
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                      <X className="size-4" />
                    </Button>
                  </div>

                  <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                    {mobileNavItems.map(item => (
                      <Link
                        key={item.id}
                        to={`/${item.id}`}
                        onClick={handleNavigate}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${currentPath === item.id ? 'bg-accent text-primary' : 'hover:bg-accent text-foreground'
                          }`}
                      >
                        {item.icon} {item.label}
                      </Link>
                    ))}

                    <div className="pt-2 mt-2 border-t border-border/50">
                      {user ? (
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <LogOut className="size-4" /> Log Out
                        </button>
                      ) : (
                        <>
                          {[
                            { id: 'login', label: 'Log In', icon: <User className="size-4" /> },
                            { id: 'register', label: 'Sign Up', icon: <ShieldCheck className="size-4" /> },
                          ].map(item => (
                            <Link
                              key={item.id}
                              to={`/${item.id}`}
                              onClick={handleNavigate}
                              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${currentPath === item.id ? 'bg-accent text-primary' : 'hover:bg-accent text-foreground'
                                }`}
                            >
                              {item.icon} {item.label}
                            </Link>
                          ))}
                        </>
                      )}
                    </div>
                  </nav>

                  <div className="p-4 border-t border-border space-y-2">
                    {user ? (
                      <>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Wallet Balance</span>
                          <span className="font-bold text-primary">
                            {formatUsd(walletBalance)}
                          </span>
                        </div>
                        <Link to="/lotteries" onClick={handleNavigate} className="w-full">
                          <Button className="w-full gold-gradient text-fortune-navy font-bold">
                            Play Now
                          </Button>
                        </Link>
                      </>
                    ) : (
                      <Link to="/login" onClick={handleNavigate} className="w-full">
                        <Button className="w-full gold-gradient text-fortune-navy font-bold">
                          Login to Play
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
