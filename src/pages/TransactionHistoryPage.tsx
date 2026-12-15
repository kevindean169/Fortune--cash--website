import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { fetchTransactions, type ApiTransaction } from '@/lib/fortuneApi'
import { formatUsd } from '@/lib/currency'
import { Search, Calendar } from 'lucide-react'

export function TransactionHistoryPage() {
  const { accessToken } = useAuth()
  const [apiData, setApiData] = useState<ApiTransaction[]>([])
  const [page, setPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const ITEMS_PER_PAGE = 10;

  // Filter States
  const [searchQuery, setSearchQuery] = useState('')
  const [timeFilter, setTimeFilter] = useState('all') // 'all', 'today', 'specific'
  const [selectedDate, setSelectedDate] = useState('')

  // Reset page to 1 when filters change
  useEffect(() => {
    setPage(1)
  }, [searchQuery, timeFilter, selectedDate])

  useEffect(() => {
    if (!accessToken) {
      setLoading(false)
      return
    }

    let cancelled = false
    setError(null)
    setLoading(true)

    const delayDebounce = setTimeout(() => {
      const options: any = {}
      if (searchQuery.trim() !== '') {
        options.search = searchQuery.trim()
      }
      if (timeFilter === 'today') {
        options.filter = 'today'
        const todayStr = new Date().toLocaleDateString('en-CA')
        options.startdate = todayStr
        options.enddate = todayStr
      } else if (timeFilter === 'specific' && selectedDate) {
        options.startdate = selectedDate
        options.enddate = selectedDate
      }

      fetchTransactions(accessToken, page, ITEMS_PER_PAGE, options)
        .then((result) => {
          if (cancelled) return
          setApiData(result.items)
          setLastPage(Math.max(result.lastPage, 1))
        })
        .catch((err: Error) => {
          if (cancelled) return
          setApiData([])
          setError(err.message)
        })
        .finally(() => {
          if (!cancelled) {
            setLoading(false)
            window.scrollTo(0, 0)
          }
        })
    }, searchQuery ? 300 : 0)

    return () => {
      cancelled = true
      clearTimeout(delayDebounce)
    }
  }, [accessToken, page, searchQuery, timeFilter, selectedDate])

  const typeBadge = (type: string) => {
    const normalized = type.toLowerCase()
    if (/\bbet/.test(normalized)) return 'bg-primary/15 text-primary border-primary/40'
    if (/\bwin/.test(normalized)) return 'bg-green-500/15 text-green-400 border-green-500/40'
    if (normalized.includes('deposit')) return 'bg-green-500/10 text-green-400 border-green-500/20'
    if (normalized.includes('withdrawal')) return 'bg-red-500/10 text-red-400 border-red-500/20'
    if (normalized.includes('payout') || normalized.includes('winning')) return 'bg-primary/10 text-primary border-primary/20'
    return 'bg-muted text-muted-foreground border-border'
  }

  return (
    <div className="space-y-5 sm:space-y-6 animate-in fade-in slide-in-from-bottom-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Wallet <span className="gold-text">Transactions</span>
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm mt-1">Track deposit funding, payouts, and ticket purchase audits</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row gap-2 sm:gap-4 items-stretch lg:items-center justify-between mb-4 sm:mb-6 bg-fortune-card border border-border/60 p-2 sm:p-4 rounded-xl">
        <div className="relative flex-1 lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
          <input
            type="text"
            placeholder="Search by Transaction ID or Order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-background border border-border rounded-xl pl-9 pr-4 py-2 sm:py-2.5 text-xs text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-stretch sm:items-center gap-2 sm:gap-3">
          {/* Quick Filters */}
          <div className="flex shrink-0 bg-background border border-border rounded-xl p-1">
            <button
              onClick={() => {
                setTimeFilter('all')
                setSelectedDate('')
              }}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold rounded-lg uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${timeFilter === 'all'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              All<span className="hidden sm:inline">&nbsp;Records</span>
            </button>
            <button
              onClick={() => {
                setTimeFilter('today')
                setSelectedDate('')
              }}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold rounded-lg uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${timeFilter === 'today'
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              Today
            </button>
          </div>

          {/* Specific Date Picker */}
          <div className="relative flex flex-1 sm:flex-initial min-w-0 items-center bg-background border border-border rounded-xl px-2.5 sm:px-3 py-1">
            <Calendar className="text-muted-foreground size-4 mr-2 shrink-0" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value)
                if (e.target.value) {
                  setTimeFilter('specific')
                } else {
                  setTimeFilter('all')
                }
              }}
              className="w-full min-w-0 sm:w-auto bg-transparent border-0 text-xs text-foreground focus:outline-none cursor-pointer [color-scheme:dark]"
            />
          </div>
        </div>
      </div>

      <Card className="bg-fortune-card border border-border/60 overflow-hidden">
        <CardContent className="p-0">
          {loading ? (
            <div className="p-10 sm:p-12 text-center text-muted-foreground">Loading transactions...</div>
          ) : error ? (
            <div className="p-10 sm:p-12 text-center text-red-400">{error}</div>
          ) : apiData.length === 0 ? (
            <div className="p-10 sm:p-12 text-center text-muted-foreground">No transactions found.</div>
          ) : (
            <>
              {/* Desktop / Tablet Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-white/[0.01]">
                      <th className="text-left text-muted-foreground font-medium px-4 lg:px-6 py-4 text-xs uppercase tracking-wider">Transaction ID</th>
                      <th className="text-left text-muted-foreground font-medium px-4 lg:px-6 py-4 text-xs uppercase tracking-wider">Type & Details</th>
                      <th className="text-left text-muted-foreground font-medium px-4 lg:px-6 py-4 text-xs uppercase tracking-wider">Timestamp</th>
                      <th className="text-right text-muted-foreground font-medium px-4 lg:px-6 py-4 text-xs uppercase tracking-wider">Amount</th>
                      <th className="text-right text-muted-foreground font-medium px-4 lg:px-6 py-4 text-xs uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiData.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-border/50 hover:bg-white/[0.01] transition-colors">
                        <td className="px-4 lg:px-6 py-4 font-bold text-foreground">{transaction.id}</td>
                        <td className="px-4 lg:px-6 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${typeBadge(transaction.type)}`}>
                            {transaction.type}
                          </span>
                          {transaction.details && (
                            <p className="mt-2 max-w-[280px] text-xs leading-relaxed text-muted-foreground">
                              {transaction.details}
                            </p>
                          )}
                        </td>
                        <td className="px-4 lg:px-6 py-4 text-muted-foreground text-xs">{transaction.date}</td>
                        <td className={`px-4 lg:px-6 py-4 text-right font-extrabold text-sm ${transaction.positive ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.positive ? '+' : '-'}{formatUsd(Math.abs(transaction.amount))}
                        </td>
                        <td className="px-4 lg:px-6 py-4 text-right">
                          <span className="px-2 py-0.5 bg-green-500/10 text-green-400 text-xs rounded-full">
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden flex flex-col divide-y divide-border/30">
                {apiData.map((transaction) => (
                  <div key={`mobile-${transaction.id}`} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-foreground truncate">{transaction.id}</p>
                        <div className="mt-1">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${typeBadge(transaction.type)}`}>
                            {transaction.type}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className={`font-extrabold text-sm tabular-nums ${transaction.positive ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.positive ? '+' : '-'}{formatUsd(Math.abs(transaction.amount))}
                        </p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-green-500/10 text-green-400 text-[10px] font-semibold rounded-full">
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                    {transaction.details && (
                      <p className="text-xs leading-relaxed text-muted-foreground bg-background/50 p-2 rounded-lg border border-border/20">
                        {transaction.details}
                      </p>
                    )}
                    <p className="text-[11px] text-zinc-500">{transaction.date}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-center gap-2">
        <Button variant="outline" size="sm" disabled={page <= 1 || loading} onClick={() => setPage((current) => Math.max(current - 1, 1))}>
          Previous
        </Button>
        <div className="h-9 px-4 rounded-md border border-border bg-background flex items-center text-sm font-bold">
          {page} / {lastPage}
        </div>
        <Button variant="outline" size="sm" disabled={page >= lastPage || loading} onClick={() => setPage((current) => current + 1)}>
          Next
        </Button>
      </div>
    </div>
  )
}
