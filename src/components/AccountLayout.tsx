import { Outlet, NavLink } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import {
  User as UserIcon, Wallet, Trophy, Ticket, LogOut, 
  ChevronRight, LayoutDashboard, FileText
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useTabManagement } from '@/context/TabManagementContext'
import { formatUsd } from '@/lib/currency'

export function AccountLayout() {
  const { user, walletBalance, logout } = useAuth()
  const { isTabEnabled } = useTabManagement()

  const navItems = [
    { path: '/tickets', label: 'My Tickets', icon: Ticket, hide: !isTabEnabled('purchased') },
    { path: '/winnings', label: 'My Winnings', icon: Trophy, hide: !isTabEnabled('winnings') },
    { path: '/wallet', label: 'My Wallet', icon: Wallet },
    { path: '/transactions', label: 'My Transactions', icon: FileText, hide: !isTabEnabled('transaction') },
    { path: '/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { path: '/profile', label: 'Personal Details', icon: UserIcon },
  ].filter(item => !item.hide)

  // phones use the order above; the desktop sidebar keeps its original order
  const desktopOrder = ['/dashboard', '/profile', '/wallet', '/transactions', '/tickets', '/winnings']
  const desktopNavItems = [...navItems].sort((a, b) => desktopOrder.indexOf(a.path) - desktopOrder.indexOf(b.path))

  return (
    <div className="pt-8 pb-4 md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Page Title — hidden on mobile */}
        <div className="hidden md:flex mb-6 md:mb-8 items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">
              My <span className="gold-text">Account</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">Manage your dashboard, tickets, and wallet balance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 lg:gap-8">
          
          {/* Mobile Account Quick Menu — shown only on < md */}
          <div className="grid md:hidden grid-cols-3 min-w-0 w-full">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={`mobile-${item.path}`}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex flex-col items-center gap-1 px-1 py-2.5 text-[11px] leading-tight font-bold text-center border-b-[3px] transition-colors ${
                      isActive
                        ? 'text-primary border-primary bg-gradient-to-t from-primary/20 to-transparent'
                        : 'text-muted-foreground border-border/40 hover:text-foreground'
                    }`
                  }
                >
                  <Icon className="size-4 shrink-0" />
                  {item.label}
                </NavLink>
              )
            })}
          </div>

          {/* Sidebar Navigation — shown on md+ (iPad & Desktop) */}
          <div className="hidden md:block md:col-span-4 lg:col-span-3 space-y-5 lg:space-y-6">
            
            {/* User Summary Card */}
            <Card className="bg-fortune-card border border-border/60 text-center">
              <CardContent className="p-5 lg:p-6">
                <div className="w-16 h-16 lg:w-20 lg:h-20 mx-auto rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-3 lg:mb-4">
                  <span className="text-2xl lg:text-3xl font-black text-primary">{(user?.username || 'U').charAt(0).toUpperCase()}</span>
                </div>
                <h2 className="font-bold text-base lg:text-lg text-foreground truncate">
                  {user?.username || 'Player'}
                </h2>
                <div className="pt-3 mt-3 lg:pt-4 lg:mt-4 border-t border-border/50">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Wallet Balance</p>
                  <p className="font-extrabold text-lg lg:text-xl text-green-400">{formatUsd(walletBalance)}</p>
                </div>
              </CardContent>
            </Card>

            {/* Nav Menu */}
            <Card className="bg-fortune-card border border-border/60 overflow-hidden">
              <CardContent className="p-2 space-y-1">
                {desktopNavItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `w-full flex items-center justify-between px-2.5 py-2.5 lg:p-3 rounded-lg text-xs lg:text-sm font-bold transition-all ${
                          isActive 
                            ? 'bg-primary/10 text-primary border border-primary/20' 
                            : 'text-muted-foreground hover:bg-background hover:text-foreground'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-2.5 lg:gap-3 min-w-0">
                            <Icon className="size-4 shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </div>
                          <ChevronRight className={`size-4 shrink-0 transition-transform ${isActive ? 'translate-x-1' : ''}`} />
                        </>
                      )}
                    </NavLink>
                  )
                })}
                <div className="pt-2 mt-2 border-t border-border/50">
                  <button onClick={() => logout()} className="w-full flex items-center gap-2.5 lg:gap-3 px-2.5 py-2.5 lg:p-3 rounded-lg text-xs lg:text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors">
                    <LogOut className="size-4 shrink-0" />
                    Sign Out
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-8 lg:col-span-9 min-w-0">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
