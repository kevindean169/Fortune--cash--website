import { useState, useEffect, useCallback, useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, X, Ticket, Clock, Hash, ChevronDown, ChevronUp, ChevronRight, Trash2, Info } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useTabManagement } from '@/context/TabManagementContext'
import { useDateTimeCountdown } from '@/hooks/useDateTimeCountdown'
import { submitLotteryPurchase } from '@/lib/lotteryPurchase'
import { clampRemainingLimit, getCartHeldAmount } from '@/lib/betLimits'
import { RecentDrawsTab } from '@/components/RecentDrawsTab'
import { LotterySkeleton } from '@/components/LotterySkeleton'

interface BetItem {
  id: number
  gameId?: string
  number: string
  gameName: string
  drawTime: string
  apiDrawTime?: string
  amount: number
  batchId?: string
}

interface SoldOutDrawOption {
  value: string
  label: string
}

const getImageUrl = (imagePath: string) => {
  if (!imagePath) return '/favicon.png'
  if (imagePath.startsWith('http')) return imagePath
  const baseUrl = (import.meta.env.VITE_API_URL || 'https://fortunescash.com').replace(/\/$/, '')
  return `${baseUrl}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
}

import './LotteryPurchase.css';
export function MoneyTimePage() {
  const routerNavigate = useNavigate()
  const navigate = (path: string) => routerNavigate(path === 'home' ? '/' : `/${path}`)
  const [searchParams] = useSearchParams()
  const urlId = searchParams.get('id')

  const { accessToken, fetchWallet } = useAuth()
  const { isTabEnabled } = useTabManagement()

  // Dynamic States
  const [lotteryId, setLotteryId] = useState<string | null>(urlId)
  const [lotteryData, setLotteryData] = useState<any>(null)
  const [howToPlayData, setHowToPlayData] = useState<string>('')
  const [priceData, setPriceData] = useState<any>(null)
  const [soldOutList, setSoldOutList] = useState<any[]>([])
  const [megaballLimit, setMegaballLimit] = useState<any>(null)
  const [monstaballLimit, setMonstaballLimit] = useState<any>(null)
  const [selectedSoldOutTime, setSelectedSoldOutTime] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Flow states
  const [showNumberGrid, setShowNumberGrid] = useState<boolean>(false)
  const [selectedNumber, setSelectedNumber] = useState('')
  const [selectedDrawTimes, setSelectedDrawTimes] = useState<string[]>([])
  const [betAmounts, setBetAmounts] = useState<Record<string, string>>({}) // GameId -> Amount mapping
  const [amountInputWarnings, setAmountInputWarnings] = useState<Record<string, string>>({})
  const [cart, setCart] = useState<BetItem[]>([])
  const [payoutSuccess, setPayoutSuccess] = useState(false)
  const [successOrderNo, setSuccessOrderNo] = useState<string | null>(null)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [alertModal, setAlertModal] = useState<{ isOpen: boolean; message: string; isLoginRedirect?: boolean }>({ isOpen: false, message: '', isLoginRedirect: false })
  const showAlert = (message: string, isLoginRedirect = false) => setAlertModal({ isOpen: true, message, isLoginRedirect })
  const [showCartModal, setShowCartModal] = useState(false)
  const [editingGameAmount, setEditingGameAmount] = useState<string | null>(null)
  const [tempSelectedNumber, setTempSelectedNumber] = useState('')
  const [tempBetAmount, setTempBetAmount] = useState('')

  // Money Time Slot Modal States
  const [moneyTimeDraws, setMoneyTimeDraws] = useState<any[]>([])
  const [isDrawModalOpen, setIsDrawModalOpen] = useState<boolean>(false)
  const [tempSelectedDrawTimes, setTempSelectedDrawTimes] = useState<string[]>([])
  const [activeHourTab, setActiveHourTab] = useState<string>('')

  // Local configurations fallback
  const localConfig = {
    name: 'Money Time',
    type: 'Cashpot Money Time',
    range: 36,
    isGrid: true,
    betOptions: [
      { id: '6', name: 'Cashpot Money Time', rate: '26x payout' },
    ],
    drawTimes: ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'],
  }

  // 1. Resolve Lottery ID from type if not in URL
  useEffect(() => {
    if (urlId) {
      setLotteryId(urlId)
      return
    }

    const headers: any = {
      'X-App-Key': import.meta.env.VITE_AUTH_API_KEY || '3f8a178ff8b15c4255dfa95cc85b41b29ff5fec509f8f56ce5bb1529ea8ab794',
    }
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`
    }

    const baseUrl = import.meta.env.VITE_API_URL || ''
    fetch(`${baseUrl}/api/lotteries`, { headers })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success' && Array.isArray(data.data)) {
          const matched = data.data.find((lot: any) => {
            const typeLower = lot.type.toLowerCase()
            return typeLower.includes('money time')
          })
          if (matched) {
            setLotteryId(String(matched.id))
          }
        }
      })
      .catch((err) => console.error('Failed to resolve lottery ID from list:', err))
  }, [urlId, accessToken])

  // 2. Fetch Lottery details (singlelottery, how-to-play, price) once ID is resolved
  const fetchLotteryData = useCallback(() => {
    if (!lotteryId) return

    setError(null)

    const headers: any = {
      'X-App-Key': import.meta.env.VITE_AUTH_API_KEY || '3f8a178ff8b15c4255dfa95cc85b41b29ff5fec509f8f56ce5bb1529ea8ab794',
    }
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`
    }

    const baseUrl = import.meta.env.VITE_API_URL || ''

    const safeFetchJson = (url: string, options?: any) =>
      fetch(url, options).then(async (res) => {
        const contentType = res.headers.get('content-type')
        if (contentType && contentType.includes('application/json')) {
          const data = await res.json()
          if (!res.ok) throw new Error(data.message || `API error: ${res.status}`)
          return data
        }
        throw new Error(`Invalid API response (Status: ${res.status}). Expected JSON.`)
      })

    Promise.all([
      safeFetchJson(`${baseUrl}/api/singlelottery/${lotteryId}`, { headers }),
      safeFetchJson(`${baseUrl}/api/how-to-play/${lotteryId}`, { headers }).catch(() => null),
      safeFetchJson(`${baseUrl}/api/price/${lotteryId}`, { headers }).catch(() => null),
      safeFetchJson(`${baseUrl}/api/lotteryDraws/${lotteryId}`, { headers }).catch(() => null)
    ])
      .then(([singleRes, howRes, priceRes, drawsRes]) => {
        if (singleRes.status === 'success' && singleRes.data) {
          setLotteryData(singleRes.data)
        } else {
          throw new Error(singleRes.message || 'Failed to fetch lottery details')
        }

        if (howRes?.status === 'success' && howRes.data) {
          setHowToPlayData(howRes.data.howToPlay)
        }

        if (priceRes?.status === 'success' && priceRes.data) {
          setPriceData(priceRes.data)
        }

        if (drawsRes?.status === 'success' && drawsRes.data) {
          const dData = drawsRes.data;
          const drawsArray = Array.isArray(dData) ? dData : (Array.isArray(dData.draws) ? dData.draws : []);
          setMoneyTimeDraws(drawsArray)
        }

        setLoading(false)
      })
      .catch((err) => {
        console.error('Error fetching lottery details:', err)
        setError(err.message || 'An error occurred while loading lottery details.')
        setLoading(false)
      })
  }, [lotteryId, accessToken])

  

  useEffect(() => {
    if (lotteryId) {
      setLoading(true)
      fetchLotteryData()
    }
  }, [lotteryId, fetchLotteryData])

  // Dynamic config construction
  const config = {
    name: lotteryData?.name || localConfig.name,
    type: lotteryData?.type || localConfig.type,
    range: 36,
    isGrid: true,
    drawTimes: lotteryData?.drawDetails?.map((d: any) => d.draw_time) || localConfig.drawTimes,
    games: (lotteryData?.gameDetails || priceData?.gameDetails) ?
      (lotteryData?.gameDetails || priceData?.gameDetails).map((game: any) => {
        const lotGame = lotteryData?.gameDetails?.find((g: any) => g.game_id === game.game_id);
        const presets = game.bet_option || lotGame?.bet_option || [];
        return {
          id: game.game_id.toString(),
          name: game.game_name,
          defaultAmount: game.bet_amount,
          defaultAmountMonsta: game.bet_amount_monsta,
          presets: presets.length > 0 ? presets : ['5', '10', '25', '50', '100'],
        }
      }) : localConfig.betOptions.map(o => ({
        id: o.id,
        name: o.name,
        defaultAmount: 10,
        defaultAmountMonsta: null,
        presets: ['5', '10', '25', '50', '100']
      }))
  }

  const isNotStarted = lotteryData?.startDateTime ? new Date().getTime() < new Date(lotteryData.startDateTime).getTime() : false;
  // Live countdown to next draw
  // For MoneyTime, derive next draw from moneyTimeDraws (slot API) since singlelottery.currentDraw is not accurate for this type
  const nextMoneyTimeDrawUtc = (() => {
    if (isNotStarted) return lotteryData?.startDateTime;
    if (!Array.isArray(moneyTimeDraws) || moneyTimeDraws.length === 0) {
      return lotteryData?.currentDrawUtc || lotteryData?.currentDraw || ''
    }
    const now = Date.now()
    const isNewFormat = moneyTimeDraws[0] && ('datetime' in moneyTimeDraws[0] || 'draws' in moneyTimeDraws[0])
    if (isNewFormat) {
      // Collect all draw datetimes across all slots
      const allDrawDates: Date[] = []
      moneyTimeDraws.forEach((slot: any) => {
        if (!slot.datetime || !Array.isArray(slot.draws)) return
        const tIndex = slot.datetime.indexOf('T')
        const datePart = tIndex !== -1 ? slot.datetime.substring(0, tIndex) : null
        slot.draws.forEach((dr: any) => {
          let dtStr = dr.draw_time
          if (datePart && !dtStr.includes('-') && !dtStr.includes('T')) {
            dtStr = `${datePart}T${dtStr}`
          }
          const dt = parseJamaicaDrawDate(dtStr)
          if (!isNaN(dt.getTime()) && dt.getTime() > now) {
            allDrawDates.push(dt)
          }
        })
      })
      if (allDrawDates.length > 0) {
        allDrawDates.sort((a, b) => a.getTime() - b.getTime())
        return allDrawDates[0].toISOString()
      }
      // Try slot-level datetimes as fallback
      const slotDates: Date[] = []
      moneyTimeDraws.forEach((slot: any) => {
        if (!slot.datetime) return
        const dt = parseJamaicaDrawDate(slot.datetime)
        if (!isNaN(dt.getTime()) && dt.getTime() > now) slotDates.push(dt)
      })
      if (slotDates.length > 0) {
        slotDates.sort((a, b) => a.getTime() - b.getTime())
        return slotDates[0].toISOString()
      }
    } else {
      // Old format
      const futureDates: Date[] = []
      moneyTimeDraws.forEach((draw: any) => {
        if (!draw.draw_date || !draw.draw_time) return
        const dt = parseJamaicaDrawDate(`${draw.draw_date}T${draw.draw_time}`)
        if (!isNaN(dt.getTime()) && dt.getTime() > now) futureDates.push(dt)
      })
      if (futureDates.length > 0) {
        futureDates.sort((a, b) => a.getTime() - b.getTime())
        return futureDates[0].toISOString()
      }
    }
    return lotteryData?.currentDrawUtc || lotteryData?.currentDraw || ''
  })()
  const [d, h, m, s] = useDateTimeCountdown(nextMoneyTimeDrawUtc, () => {
    fetchLotteryData();
  })

  const isExpired = lotteryData?.stopDateTime ? new Date().getTime() > new Date(lotteryData.stopDateTime).getTime() : false;
  const showCross = isNotStarted || isExpired;



  // Tab State
  const [activeTab, setActiveTab] = useState<'buy' | 'prize' | 'how' | 'soldout' | 'recent'>('buy')

  const moneyTimeGroups = useMemo(() => {
    if (!Array.isArray(moneyTimeDraws) || moneyTimeDraws.length === 0) return [];

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const isNewFormat = moneyTimeDraws[0] && ('datetime' in moneyTimeDraws[0] || 'draws' in moneyTimeDraws[0]);

    if (isNewFormat) {
      return moneyTimeDraws.map((slot: any) => {
        if (!slot.datetime || !Array.isArray(slot.draws)) return null;

        const tIndex = slot.datetime.indexOf('T');
        if (tIndex === -1) return null;

        const datePart = slot.datetime.substring(0, tIndex);

        const slotDate = parseJamaicaDrawDate(slot.datetime);
        const localSlotHour = slotDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
        const localSlotDateLabel = `${String(slotDate.getDate()).padStart(2, '0')} ${months[slotDate.getMonth()]} ${slotDate.getFullYear()}`;
        const label = `${localSlotDateLabel}, ${localSlotHour}`;
        const key = slot.datetime;

         const parsedDraws = slot.draws.map((d: any) => {
          let drawDateTimeStr = d.draw_time;
          if (!drawDateTimeStr.includes('-') && !drawDateTimeStr.includes('T')) {
            drawDateTimeStr = `${datePart}T${drawDateTimeStr}`;
          }
          const drawDate = parseJamaicaDrawDate(drawDateTimeStr);
          const drawDisplayTime = drawDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
          const localDrawDateLabel = `${String(drawDate.getDate()).padStart(2, '0')} ${months[drawDate.getMonth()]} ${drawDate.getFullYear()}`;
          const fullTime = `${localDrawDateLabel}, ${drawDisplayTime}`;

          return {
            id: d.draw_no || d.timestamp || Math.random(),
            time: drawDisplayTime,
            fullTime: fullTime,
            apiDrawTime: d.draw_time,
            timestamp: drawDate.getTime(),
            raw: d
          };
        });

        return {
          key,
          label,
          draws: parsedDraws
        };
      }).filter(Boolean);
    }

    // Old format fallback:
    const sortedDraws = [...moneyTimeDraws]
      .filter(d => d.draw_date && d.draw_time)
      .sort((a, b) => {
        const datetimeA = `${a.draw_date}T${a.draw_time}`;
        const datetimeB = `${b.draw_date}T${b.draw_time}`;
        return datetimeA.localeCompare(datetimeB);
      });

    const groups: { key: string; label: string; draws: any[] }[] = [];

    sortedDraws.forEach(draw => {
      const drawDate = parseJamaicaDrawDate(`${draw.draw_date}T${draw.draw_time}`);
      const drawMs = drawDate.getTime();

      let foundGroup = false;
      if (groups.length > 0) {
        const lastGroup = groups[groups.length - 1];
        const startDraw = lastGroup.draws[0].raw;
        const startDrawDate = parseJamaicaDrawDate(`${startDraw.draw_date}T${startDraw.draw_time}`);
        const startMs = startDrawDate.getTime();

        if (drawMs >= startMs && drawMs < startMs + 60 * 60 * 1000) {
          foundGroup = true;
          const displayTime = drawDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
          const dateLabel = `${String(drawDate.getDate()).padStart(2, '0')} ${months[drawDate.getMonth()]} ${drawDate.getFullYear()}`;
          lastGroup.draws.push({
            id: draw.id,
            time: displayTime,
            fullTime: `${dateLabel}, ${displayTime}`,
            apiDrawTime: draw.draw_time,
            timestamp: drawMs,
            raw: draw
          });
        }
      }

      if (!foundGroup) {
        const displayTime = drawDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
        const dateLabel = `${String(drawDate.getDate()).padStart(2, '0')} ${months[drawDate.getMonth()]} ${drawDate.getFullYear()}`;
        const label = `${dateLabel}, ${displayTime}`;
        const key = `${draw.draw_date}_${draw.draw_time}`;

        groups.push({
          key,
          label,
          draws: [{
            id: draw.id,
            time: displayTime,
            fullTime: `${dateLabel}, ${displayTime}`,
            apiDrawTime: draw.draw_time,
            timestamp: drawMs,
            raw: draw
          }]
        });
      }
    });

    return groups;
  }, [moneyTimeDraws]);

  function getMoneyTimeGroups() {
    return moneyTimeGroups;
  }


  const groups = moneyTimeGroups
  useEffect(() => {
    if (groups.length > 0 && !activeHourTab) {
      setActiveHourTab((groups[0] as { key: string }).key)
    }
  }, [groups, activeHourTab])

  // 3. Keep sold out draw selection aligned with the available schedule
  useEffect(() => {
    const availableSoldOutDrawOptions = getSoldOutDrawOptions()
    if (
      activeTab === 'soldout' &&
      availableSoldOutDrawOptions.length > 0 &&
      !availableSoldOutDrawOptions.some((option) => option.value === selectedSoldOutTime)
    ) {
      setSelectedSoldOutTime(availableSoldOutDrawOptions[0].value)
    }
  }, [activeTab, selectedSoldOutTime, moneyTimeDraws, config.drawTimes])

  // 4. Fetch Sold Out Numbers when tab active or draw time changes
  useEffect(() => {
    if (activeTab === 'soldout' && lotteryId && selectedSoldOutTime) {
      const headers: any = {
        'X-App-Key': import.meta.env.VITE_AUTH_API_KEY || '3f8a178ff8b15c4255dfa95cc85b41b29ff5fec509f8f56ce5bb1529ea8ab794',
      }
      if (accessToken) {
        headers['Authorization'] = `Bearer ${accessToken}`
      }

      const baseUrl = import.meta.env.VITE_API_URL || ''
      let cleanDrawTime = selectedSoldOutTime
      if (cleanDrawTime.includes('T')) {
        cleanDrawTime = cleanDrawTime.split('T')[1]
      } else if (cleanDrawTime.includes(' ')) {
        const parts = cleanDrawTime.split(' ')
        if (parts[0].includes('-')) {
          cleanDrawTime = parts[1]
        }
      }
      if (cleanDrawTime.includes(':')) {
        cleanDrawTime = cleanDrawTime.split(':').slice(0, 2).join(':')
      }
      fetch(`${baseUrl}/api/cashpotMoney-sold-out-numbers/${lotteryId}?draw_time=${cleanDrawTime}`, { headers })
        .then(async (res) => {
          const contentType = res.headers.get('content-type')
          if (contentType && contentType.includes('application/json')) {
            return res.json()
          }
          throw new Error('Expected JSON response')
        })
        .then(resData => {
          if (resData.status === 'success' && Array.isArray(resData.data)) {
            setSoldOutList(resData.data)
            setMegaballLimit(resData.megaball !== undefined ? resData.megaball : null)
            setMonstaballLimit(resData.monstaball !== undefined ? resData.monstaball : null)
          } else {
            setSoldOutList([])
            setMegaballLimit(null)
            setMonstaballLimit(null)
          }
        })
        .catch(err => {
          console.error('Fetch sold out numbers error:', err)
          setSoldOutList([])
          setMegaballLimit(null)
          setMonstaballLimit(null)
        })
    }
  }, [activeTab, selectedSoldOutTime, lotteryId, accessToken])

  // Monitor draw times and remove passed ones
  useEffect(() => {
    const interval = setInterval(() => {
      const passedSelected = selectedDrawTimes.filter(time => isMoneyTimeDrawPassed(time))
      const passedInCart = Array.from(new Set(
        cart.map(item => item.drawTime).filter(time => isMoneyTimeDrawPassed(time))
      ))

      const allPassed = Array.from(new Set([...passedSelected, ...passedInCart]))

      if (allPassed.length > 0) {
        const displays = allPassed.map(t => {
          // If it contains a date/time formatted string, clean it up for display
          if (t.includes(',')) {
            return t.split(',')[1].trim();
          }
          return t;
        }).join(', ')
        showAlert(`The following draw time(s) have passed: ${displays}. They have been removed from your selection and cart.`)

        setSelectedDrawTimes(prev => prev.filter(t => !allPassed.includes(t)))
        setCart(prev => prev.filter(item => !allPassed.includes(item.drawTime)))
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [selectedDrawTimes, cart, moneyTimeDraws])

  function parseJamaicaDrawDate(dateTimeStr: string): Date {
    if (!dateTimeStr) return new Date(NaN);
    let cleaned = dateTimeStr.trim();
    if (cleaned.includes(' ')) {
      cleaned = cleaned.replace(' ', 'T');
    }
    cleaned = cleaned.substring(0, 19);
    return new Date(cleaned + '-05:00');
  }

  function isMoneyTimeDrawPassed(timeStr: string): boolean {
    if (!timeStr) return false;
    const groups = getMoneyTimeGroups();
    for (const group of groups) {
      const found = group?.draws?.find((draw: any) => draw.fullTime === timeStr || draw.time === timeStr);
      if (found && found.timestamp) {
        return Date.now() > found.timestamp;
      }
    }
    const date = parseJamaicaDrawDate(timeStr);
    if (!isNaN(date.getTime())) {
      return Date.now() > date.getTime();
    }
    return false;
  }

  function formatSoldOutDrawTimeToLocal(timeStr: string): string {
    const directDate = parseJamaicaDrawDate(timeStr)
    if (!Number.isNaN(directDate.getTime())) {
      const localTimeDisplay = directDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true })
      const localDateDisplay = directDate.toLocaleDateString(undefined, { day: '2-digit', month: 'short' })
      return `${localTimeDisplay} (${localDateDisplay})`
    }

    const jamaicaDate = new Date().toLocaleString('en-US', { timeZone: 'America/Jamaica' }).split(',')[0]
    const fallbackDate = parseJamaicaDrawDate(`${jamaicaDate} ${timeStr}`)
    if (Number.isNaN(fallbackDate.getTime())) {
      return timeStr
    }

    const localTimeDisplay = fallbackDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true })
    const localDateDisplay = fallbackDate.toLocaleDateString(undefined, { day: '2-digit', month: 'short' })
    return `${localTimeDisplay} (${localDateDisplay})`
  }

  function getSoldOutDrawOptions(): SoldOutDrawOption[] {
    const groups = getMoneyTimeGroups()
    if (groups.length > 0) {
      const options: SoldOutDrawOption[] = []
      const seen = new Set<string>()

      groups.forEach((group: any) => {
        group?.draws?.forEach((draw: any) => {
          const value = String(draw?.apiDrawTime || '').trim()
          if (!value || seen.has(value)) return

          seen.add(value)
          options.push({
            value,
            label: draw?.fullTime || formatSoldOutDrawTimeToLocal(value),
          })
        })
      })

      if (options.length > 0) return options
    }

    return config.drawTimes.map((time: string) => ({
      value: time,
      label: formatSoldOutDrawTimeToLocal(time),
    }))
  }

  // getNumberWarning intentionally removed (unused)

  const resolveApiDrawTime = (time: string): string => {
    if (config.drawTimes.includes(time)) return time

    const groups = getMoneyTimeGroups()
    for (const group of groups) {
      const found = group?.draws?.find((draw: any) => draw.fullTime === time)
      if (found?.apiDrawTime) return found.apiDrawTime
    }

    return time
  }

  const normalizeDrawTimeKey = (value: string) => {
    const match = String(value || '').match(/(\d{2}:\d{2})/)
    return match ? match[1] : String(value || '').trim().toLowerCase()
  }

  const normalizeMoneyTimeTicketNumber = (value: string | number | undefined) => {
    const raw = String(value ?? '').trim()
    if (raw === '0' || raw === '00') return raw
    const numeric = Number(raw)
    if (!Number.isNaN(numeric) && numeric >= 0) {
      return String(numeric).padStart(2, '0')
    }
    return raw
  }

  const getMoneyTimeGameId = () => {
    const moneyTimeGame = config.games.find((game: { id: string; name: string }) =>
      game.name.toLowerCase().includes('money time') || game.name.toLowerCase().includes('cashpot')
    )
    return moneyTimeGame?.id || config.games[0]?.id || ''
  }

  const getMoneyTimeGameIds = () => {
    const cashpotGame = config.games.find((game: { id: string; name: string }) => game.name.toLowerCase().includes('cashpot'))
    const megaballGame = config.games.find((game: { id: string; name: string }) => game.name.toLowerCase().includes('mega'))
    const monstaballGame = config.games.find((game: { id: string; name: string }) => game.name.toLowerCase().includes('monsta'))

    return {
      cashpot: cashpotGame?.id || getMoneyTimeGameId(),
      megaball: megaballGame?.id,
      monstaball: monstaballGame?.id,
    }
  }

  const getBetAmountWarning = (gameIdStr: string, amountStr: string): string | null => {
    if (!amountStr) return null
    const amountVal = parseFloat(amountStr)
    if (isNaN(amountVal) || amountVal <= 0) return 'Enter a valid amount.'

    const gameIds = getMoneyTimeGameIds()
    const cashpotVal = parseFloat(betAmounts[gameIds.cashpot || ''] || '0')

    if ((gameIdStr === gameIds.megaball || gameIdStr === gameIds.monstaball) && cashpotVal <= 0) {
      return 'Must place a Cashpot bet first.'
    }

    if (gameIdStr === gameIds.megaball && amountVal > cashpotVal) {
      return 'Cannot be greater than Cashpot bet.'
    }
    if (gameIdStr === gameIds.monstaball) {
      if (amountVal > cashpotVal) {
        return 'Cannot be greater than Cashpot bet.'
      }
      const megaVal = parseFloat(betAmounts[gameIds.megaball || ''] || '0')
      if (amountVal > megaVal) {
        return 'Cannot be greater than Megaball bet.'
      }
    }

    // Realtime Bet limit warning
    const limitInfo = getMinLimitForGame(gameIdStr)
    if (limitInfo.limit !== Infinity && amountVal > limitInfo.limit) {
      const ticketNumber = getSelectedTicketNumber()
      return `Exceeds limit of $${limitInfo.limit}${ticketNumber ? ` for #${ticketNumber}` : ''}${limitInfo.time ? ` at ${limitInfo.time}` : ''}`
    }

    return null
  }

  const getSelectedTicketNumber = () => {
    if (!selectedNumber) return ''
    return normalizeMoneyTimeTicketNumber(selectedNumber)
  }

  const getNumberSpecificLimit = (gameIdStr: string, time: string): number => {
    const ticketNumber = getSelectedTicketNumber()
    if (!ticketNumber) return Infinity

    const apiDrawTime = resolveApiDrawTime(time)
    const entries = Array.isArray(lotteryData?.remainingBetLimit) ? lotteryData.remainingBetLimit : []
    const matched = entries.filter((entry: any) =>
      String(entry?.game_id) === gameIdStr &&
      normalizeDrawTimeKey(String(entry?.draw_time)) === normalizeDrawTimeKey(apiDrawTime) &&
      normalizeMoneyTimeTicketNumber(entry?.ticket_number) === ticketNumber
    )

    if (matched.length === 0) return Infinity

    const remaining = matched
      .map((entry: any) => Number(entry?.remaining_bet))
      .filter((value: number) => Number.isFinite(value))

    return remaining.length > 0 ? Math.min(...remaining) : Infinity
  }

  const getGameLimit = (gameIdStr: string, time: string): number => {
    const apiDrawTime = resolveApiDrawTime(time)
    const drawLimitDetails = Array.isArray(lotteryData?.betlimit) && lotteryData.betlimit.length > 0
      ? lotteryData.betlimit
      : Array.isArray(lotteryData?.drawDetails)
        ? lotteryData.drawDetails
        : []
    const matchedDetail = drawLimitDetails.find((d: any) =>
      normalizeDrawTimeKey(String(d?.draw_time)) === normalizeDrawTimeKey(apiDrawTime)
    )
    const detail = matchedDetail || drawLimitDetails[0]
    if (!detail) return Infinity

    const gameIds = getMoneyTimeGameIds()
    let baseLimit = Infinity
    if (gameIdStr === gameIds.cashpot) baseLimit = parseFloat(detail.cashpot_bet_limit || 'Infinity')
    if (gameIdStr === gameIds.megaball) baseLimit = parseFloat(detail.remaining_megaball_bet_limit || detail.megaball_bet_limit || 'Infinity')
    if (gameIdStr === gameIds.monstaball) baseLimit = parseFloat(detail.remaining_monstaball_bet_limit || detail.monstaball_bet_limit || 'Infinity')

    const numberSpecificLimit = getNumberSpecificLimit(gameIdStr, time)
    if (Number.isFinite(numberSpecificLimit)) {
      baseLimit = numberSpecificLimit
    }

    const gameName = config.games.find((game: { id: string; name: string }) => game.id === gameIdStr)?.name
    const heldAmount = getCartHeldAmount(cart, gameIdStr, gameName, time, getSelectedTicketNumber())

    return clampRemainingLimit(baseLimit - heldAmount)
  }

  const getMinLimitForGame = (gameIdStr: string): { limit: number; time?: string } => {
    if (selectedDrawTimes.length === 0) return { limit: Infinity }
    let minLimit = Infinity
    let minTime = ''
    selectedDrawTimes.forEach(time => {
      const lim = getGameLimit(gameIdStr, time)
      if (lim < minLimit) {
        minLimit = lim
        minTime = time
      }
    })
    return { limit: minLimit, time: minTime }
  }

  const updateBetAmount = (gameId: string, value: string) => {
    if (!selectedNumber) {
      showAlert('Please select draw time(s) and bet number first.')
      return
    }
    if (value === '') {
      setBetAmounts(prev => ({ ...prev, [gameId]: '' }))
      setAmountInputWarnings(prev => ({ ...prev, [gameId]: '' }))
      return
    }

    const warning = getBetAmountWarning(gameId, value)
    if (warning) {
      setAmountInputWarnings(prev => ({ ...prev, [gameId]: warning }))
      return
    }

    setBetAmounts(prev => ({ ...prev, [gameId]: value }))
    setAmountInputWarnings(prev => ({ ...prev, [gameId]: '' }))
  }


  const handleAddAllBets = () => {
    if (!selectedNumber) { showAlert('Please select or enter Bet No. 1'); return }
    const valid = selectedNumber === '0' || selectedNumber === '00' || (parseInt(selectedNumber, 10) >= 1 && parseInt(selectedNumber, 10) <= 36)
    if (!valid) {
      showAlert('For Money Time, number must be 0, 00, or between 01 and 36.')
      return
    }

    if (selectedDrawTimes.length === 0) { showAlert('Please select at least one draw time'); return }

    const gameIds = getMoneyTimeGameIds()
    const cashpotVal = parseFloat(betAmounts[gameIds.cashpot || ''] || '0')
    const megaVal = parseFloat(betAmounts[gameIds.megaball || ''] || '0')
    const monstaVal = parseFloat(betAmounts[gameIds.monstaball || ''] || '0')

    if ((megaVal > 0 || monstaVal > 0) && cashpotVal <= 0) {
      showAlert('You cannot place bets on Megaball or Monstaball without placing a Cashpot bet first.')
      return
    }
    if (megaVal > cashpotVal) {
      showAlert('Megaball bet amount cannot be greater than the Cashpot bet amount.')
      return
    }
    if (monstaVal > cashpotVal) {
      showAlert('Monstaball bet amount cannot be greater than the Cashpot bet amount.')
      return
    }
    if (monstaVal > megaVal) {
      showAlert('Monstaball bet amount cannot be greater than the Megaball bet amount.')
      return
    }

    // Validate limits
    for (const game of config.games) {
      const amountStr = betAmounts[game.id] || ''
      const amountVal = parseFloat(amountStr)
      if (amountStr !== '' && !isNaN(amountVal) && amountVal > 0) {
        for (const time of selectedDrawTimes) {
          const limit = getGameLimit(game.id, time)
          if (amountVal > limit) {
            const ticketNumber = getSelectedTicketNumber()
            showAlert(`Cannot place bet. Bet amount of $${amountVal} for ${game.name}${ticketNumber ? ` on #${ticketNumber}` : ''} exceeds the remaining limit of $${limit} for draw time ${time}.`)
            return
          }
        }
      }
    }

    const numVal = (selectedNumber === '0' || selectedNumber === '00') ? selectedNumber : selectedNumber.toString().padStart(2, '0')

    const batchId = `batch-${Date.now()}-${Math.random()}`
    const newBets: BetItem[] = []
    let hasValidBet = false

    config.games.forEach((game: { id: string; name: string; presets: string[] }) => {
      const amountStr = betAmounts[game.id] || ''
      const amountVal = parseFloat(amountStr)
      if (amountStr !== '' && !isNaN(amountVal) && amountVal > 0) {
        hasValidBet = true
        selectedDrawTimes.forEach((time) => {
          const currentGroups = getMoneyTimeGroups();
          let apiDrawTime = '';
          for (const g of currentGroups) {
            const found = g?.draws?.find((d: any) => d.fullTime === time);
            if (found) {
              apiDrawTime = found.apiDrawTime || found.raw.draw_time;
              break;
            }
          }

          newBets.push({
            id: Date.now() + Math.random(),
            batchId,
            gameId: game.id,
            number: numVal,
            gameName: game.name,
            drawTime: time,
            apiDrawTime: apiDrawTime,
            amount: amountVal,
          })
        })
      }
    })

    if (!hasValidBet) {
      showAlert('Please enter a bet amount for at least one of the options');
      return
    }

    setCart(prev => [...prev, ...newBets])
    setAmountInputWarnings({})
    setEditingGameAmount(null)
    setBetAmounts({})
  }

  const handleClearData = () => {
    setSelectedNumber('')
    setSelectedDrawTimes([])
    setBetAmounts({})
    setShowNumberGrid(false)
  }

  const groupedCart = (() => {
    const groups: { batchId: string; number: string; draws: string[]; games: { name: string; amount: number }[] }[] = [];
    cart.forEach(item => {
      const bId = item.batchId || `batch-legacy-${item.number}`;
      let existing = groups.find(g => g.batchId === bId);
      if (!existing) {
        existing = {
          batchId: bId,
          number: item.number,
          draws: [],
          games: []
        };
        groups.push(existing);
      }
      if (!existing.draws.includes(item.drawTime)) {
        existing.draws.push(item.drawTime);
      }
      const gameExists = existing.games.find(g => g.name === item.gameName && g.amount === item.amount);
      if (!gameExists) {
        existing.games.push({ name: item.gameName, amount: item.amount });
      }
    });
    return groups;
  })();

  const handleRemoveBatch = (batchId: string) => {
    setCart(cart.filter(item => (item.batchId || `batch-legacy-${item.number}`) !== batchId));
  };

  const handleRemoveDrawFromBatch = (batchId: string, drawTime: string) => {
    setCart(cart.filter(item => !((item.batchId || `batch-legacy-${item.number}`) === batchId && item.drawTime === drawTime)))
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.amount, 0)

  const handleCheckout = async () => {
    if (cart.length === 0 || !lotteryId || checkoutLoading) return

    if (!accessToken) {
      showAlert('You need to log in first to place your bets.', true)
      return
    }

    setCheckoutLoading(true)
    try {
      const purchaseResult = await submitLotteryPurchase({
        baseUrl: import.meta.env.VITE_API_URL || '',
        authBaseUrl: import.meta.env.VITE_AUTH_API_URL || '',
        accessToken,
        appKey: import.meta.env.VITE_AUTH_API_KEY || '3f8a178ff8b15c4255dfa95cc85b41b29ff5fec509f8f56ce5bb1529ea8ab794',
        lotteryId,
        cart,
        purchasePath: `/api/customer/purchase-cashpot-lottery/${lotteryId}`,
        printStatusPath: '/api/customer/printstatus-cashpot-money',
        walletGameId: config.type || config.name,
        getGameId: (item) => {
          const game = config.games.find((g: { id: string; name: string }) => g.name === item.gameName)
          return game?.id || '1'
        },
      })

      const rawOrderNo = purchaseResult?.orderNo || ''
      const displayOrderNo = rawOrderNo ? (String(rawOrderNo).startsWith('CP-') ? String(rawOrderNo) : `CP-${rawOrderNo}`) : ''
      setSuccessOrderNo(displayOrderNo)
      setPayoutSuccess(true)
      fetchWallet()
      setCart([])
      handleClearData()
      setShowCartModal(false)
    } catch (err: any) {
      console.error('Purchase error:', err)
      const errMsg = err.message || 'An error occurred while submitting purchase request.'
      if (errMsg.toLowerCase().includes('token is required') || errMsg.toLowerCase().includes('unauthorized')) {
        showAlert('You need to log in first to place your bets.', true)
      } else {
        showAlert(errMsg)
      }
    } finally {
      setCheckoutLoading(false)
    }
  }

  if (loading) {
    return <LotterySkeleton />
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center bg-background p-4 text-center">
        <p className="text-red-400 font-semibold mb-4">{error}</p>
        <Button onClick={() => navigate('lotteries')} className="bet-add-btn-green text-white font-bold">
          Back to Lotteries
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-0 py-1.5 sm:py-4 md:py-10">
      {/* Success Modal */}
      {payoutSuccess && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[120] flex items-center justify-center p-4">
          <Card className="max-w-sm w-full bg-[#0c0c0c] border border-green-500/40 text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-500/20 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400 text-3xl animate-bounce">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-1">Purchase Successful!</h3>
              <p className="text-muted-foreground text-xs mb-3">Your Money Time tickets have been registered.</p>
              {successOrderNo && (
                <div className="bg-neutral-900 border border-primary/30 rounded-lg p-2.5 mb-4">
                  <span className="text-[10px] text-muted-foreground block uppercase font-bold tracking-wider">Order Number</span>
                  <span className="font-mono text-primary font-black text-lg">#{successOrderNo}</span>
                </div>
              )}
              <div className="space-y-2">
                <Button
                  onClick={() => setPayoutSuccess(false)}
                  className="w-full gold-gradient text-white font-bold rounded-lg cursor-pointer"
                >
                  Continue Playing
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setPayoutSuccess(false)
                    navigate('/tickets')
                  }}
                  className="w-full text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  <Ticket className="size-3.5 mr-1" /> View My Tickets
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">

        {/* Lottery Header styled like App */}
        <Card className="border border-border/60 mb-2 overflow-hidden relative py-0 gap-0 min-h-0 h-20 sm:h-24 md:h-28 flex items-center bg-[#0c0c0c]">
          {/* Background Image covering full card */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={getImageUrl(lotteryData?.image)}
              alt={config.name}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          </div>

          <CardContent className="p-3 sm:p-4 md:p-5 flex flex-row items-center justify-between gap-2 sm:gap-4 w-full relative z-10">
            {/* Left side: Back button + Name and Type in one row */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                onClick={() => navigate('lotteries')}
                className="size-8 sm:size-9 bg-background/80 backdrop-blur border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all shrink-0"
              >
                <ArrowLeft className="size-4" />
              </button>

              <div className="min-w-0">
                <h1 className="text-sm sm:text-lg md:text-xl font-black text-white uppercase tracking-wide truncate leading-tight">
                  {config.name}
                </h1>
                <p className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider truncate leading-none mt-0.5">
                  Type: <span className="text-primary">{config.type}</span>
                </p>
              </div>
            </div>

            {/* Right side: Timer in one compact row */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <span className="text-[10px] lg:text-xs text-muted-foreground font-black uppercase tracking-widest hidden sm:inline mr-1 lg:mr-3">
                Next Draw:
              </span>
              <div className="flex items-center gap-0.5 sm:gap-1 text-[11px] sm:text-sm lg:text-lg font-black tabular-nums bg-black/60 border border-primary/20 px-2 py-1 sm:px-2.5 sm:py-1.5 lg:px-4 lg:py-2 rounded-lg text-white shadow-[0_0_10px_rgba(var(--primary),0.1)]">
                <span className="text-primary">{d}d</span>
                <span className="text-muted-foreground/60">:</span>
                <span>{h}h</span>
                <span className="text-muted-foreground/60">:</span>
                <span>{m}m</span>
                <span className="text-muted-foreground/60">:</span>
                <span className="text-primary animate-pulse">{s}s</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Tabs */}
        <div className="relative mb-2 group">
          <div className="flex gap-0 border-b border-border/50 overflow-x-auto scrollbar-hide">
          {([
            { id: 'buy', label: 'Buy Tickets' },
            { id: 'prize', label: 'Prize Structure' },
            { id: 'how', label: 'How to Play' },
            { id: 'soldout', label: 'Sold Out Numbers', hide: !isTabEnabled('sold_out') },
            { id: 'recent', label: 'Recent Draws', hide: !isTabEnabled('recent_draws') },
          ] as const).filter(tab => !('hide' in tab) || !tab.hide).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'buy'|'prize'|'how'|'soldout'|'recent')}
              className={`px-4 py-1.5 text-xs font-bold border-2 transition-all whitespace-nowrap uppercase ${activeTab === tab.id
                ? 'lottery-tab-active-gold'
                : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
            >
              {tab.label}
            </button>
          ))}
          </div>
          {/* Scroll Hint Arrow for Mobile */}
          <button 
            type="button"
            onClick={(e) => {
              const container = e.currentTarget.previousElementSibling;
              if (container) container.scrollBy({ left: 150, behavior: 'smooth' });
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center justify-center pr-2 md:hidden z-10"
          >
            <div className="bg-black/80 backdrop-blur-md rounded-full p-1.5 shadow-lg border border-white/20 text-white">
              <ChevronRight className="w-4 h-4 animate-pulse" />
            </div>
          </button>
        </div>

        {/* BUY TICKETS */}
        {activeTab === 'buy' && (
          <div>
            {showCross ? (
              <div className="flex flex-col items-center justify-center py-20 animate-fadeIn">
                <div className="w-24 h-24 rounded-full border-2 border-red-500/50 flex items-center justify-center mb-6 bg-red-500/10">
                  <X className="size-12 text-red-500" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">
                  {isNotStarted ? 'Lottery Not Started' : 'Lottery Closed'}
                </h2>
                <p className="text-muted-foreground text-sm max-w-sm text-center">
                  {isNotStarted 
                    ? 'This lottery is not open for purchase yet. Please check back later.' 
                    : 'This lottery has ended and is no longer available for purchase.'}
                </p>
              </div>
            ) : (
              <>
                {/* Desktop View */}
                <div className="hidden lg:grid grid-cols-3 gap-8">

              {/* Play Area */}
              <div className="lg:col-span-2 space-y-6">

                {/* Draw Selector Slots */}
                <Card className="lottery-card-container">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-4 border-b border-border/40 pb-3">
                      <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary font-extrabold text-xs rounded-lg uppercase tracking-wider">
                        Daily Schedule
                      </span>
                      <span className="px-3 py-1 bg-neutral-900 border border-neutral-800 text-foreground font-extrabold text-xs rounded-lg">
                        {selectedDrawTimes.length.toString().padStart(2, '0')} Selected Draws
                      </span>
                    </div>

                    <h3 className="font-black text-2xl text-white mb-4">Select your Next Draw Slots</h3>
                    <div>
                      <Button
                        type="button"
                        onClick={() => {
                          setTempSelectedDrawTimes(selectedDrawTimes)
                          setIsDrawModalOpen(true)
                        }}
                        className="w-full py-4 bg-primary text-primary-foreground font-extrabold rounded-xl hover:bg-primary/95 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(224,172,44,0.1)]"
                      >
                        <Clock className="size-4" />
                        Select Draw Times
                      </Button>

                      {selectedDrawTimes.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 max-h-[120px] overflow-y-auto p-1 bg-background/50 border border-neutral-900 rounded-xl">
                          {selectedDrawTimes.map(time => (
                            <span
                              key={time}
                              className="px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary font-bold text-xs rounded-lg flex items-center gap-1.5"
                            >
                              {time}
                              <button
                                type="button"
                                onClick={() => setSelectedDrawTimes(prev => prev.filter(t => t !== time))}
                                className="text-primary/70 hover:text-primary transition-colors font-black text-xs"
                              >
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Pick Number Panel */}
                <Card className="lottery-card-container">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-black text-2xl text-white">Pick your Bet Number</h3>
                        <p className="text-xs text-muted-foreground">Select a single lottery number to place bets on</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Bet No.</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (selectedDrawTimes.length === 0) {
                              showAlert('Please select draw time(s) first.')
                              return
                            }
                            setShowNumberGrid(!showNumberGrid)
                          }}
                          className="min-w-[160px] bg-background border border-border hover:border-primary/40 px-4 py-3 rounded-xl flex items-center justify-between font-bold text-sm text-foreground transition-all"
                        >
                          <span className={selectedNumber ? 'text-primary' : 'text-muted-foreground'}>
                            {selectedNumber ? `#${selectedNumber}` : 'Select Bet Number'}
                          </span>
                          {showNumberGrid ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                        </button>
                      </div>
                    </div>

                    {showNumberGrid && (
                      <div className="mt-6 pt-6 border-t border-border/40 animate-fadeIn">
                        <div className="grid grid-cols-6 sm:grid-cols-10 gap-2 max-h-[300px] overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-neutral-800">
                          {/* 0, 00 and 01-36 */}
                          {['0', '00', ...Array.from({ length: 36 }, (_, i) => String(i + 1).padStart(2, '0'))].map((numStr) => {
                            const isSelected = selectedNumber === numStr
                            return (
                              <button
                                key={numStr}
                                type="button"
                                onClick={() => {
                                  setSelectedNumber(numStr)
                                  setShowNumberGrid(false)
                                }}
                                className={`aspect-square rounded-xl flex items-center justify-center font-bold text-sm border transition-all ${isSelected
                                  ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_15px_rgba(224,172,44,0.3)] scale-105'
                                  : 'border-neutral-800 bg-[#0d0d0d] text-white/90 hover:border-primary/50 hover:text-white'
                                  }`}
                              >
                                {numStr}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Enter Bet Amounts for Each Game Option */}
                <Card className="lottery-card-container">
                  <CardContent className="p-6">
                    <h3 className="font-black text-2xl text-white mb-4">ENTER YOUR BET AMOUNT</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {config.games.map((game: { id: string; name: string; defaultAmount: any; defaultAmountMonsta: any; presets: string[] }, index: number) => {
                        const amount = betAmounts[game.id] || ''
                        const warning = amountInputWarnings[game.id] || getBetAmountWarning(game.id, amount)
                        let isDisabled = false;
                        if (index > 0) {
                          const prevGameId = config.games[index - 1].id;
                          const prevAmount = parseFloat(betAmounts[prevGameId] || '0');
                          isDisabled = isNaN(prevAmount) || prevAmount <= 0;
                        }

                        return (
                          <div key={game.id} className={`bg-background/40 border border-neutral-900 rounded-2xl p-4 flex flex-col justify-between min-h-[220px] transition-all ${isDisabled ? 'opacity-40 pointer-events-none' : ''}`}>
                            <div>
                              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide block mb-1">
                                {game.name}
                              </span>

                              <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60 font-extrabold text-sm">$</span>
                                <input
                                  type="number"
                                  placeholder="0.00"
                                  value={amount}
                                  onMouseDown={(e) => {
                                    if (!selectedNumber) {
                                      e.preventDefault()
                                      showAlert('Please select draw time(s) and bet number first.')
                                    }
                                  }}
                                  onChange={(e) => {
                                    let val = e.target.value;
                                    if (game.presets && game.presets.length > 0) {
                                      const maxAllowed = Math.max(...game.presets.map(Number));
                                      if (val !== '' && parseFloat(val) > maxAllowed) {
                                        val = maxAllowed.toString();
                                      }
                                    }
                                    updateBetAmount(game.id, val);
                                  }}
                                  className="w-full bg-[#0d0d0d] border border-border/80 rounded-xl pl-8 pr-4 py-3 text-sm font-extrabold text-foreground focus:outline-none focus:border-primary"
                                />
                              </div>

                              {warning && (
                                <p className="text-red-400 text-[11px] font-semibold mt-1.5 leading-tight">{warning}</p>
                              )}

                              {/* Preset Buttons per Game Input */}
                              <div className="flex flex-wrap gap-1.5 mt-2.5">
                                {game.presets.map((val: string) => (
                                  <button
                                    key={val}
                                    type="button"
                                    onClick={() => updateBetAmount(game.id, val)}
                                    className={`px-2 py-1 border text-[10px] font-extrabold rounded transition-all ${amount === val
                                      ? 'border-primary text-primary bg-primary/15'
                                      : 'border-neutral-800 bg-[#0d0d0d] text-muted-foreground hover:border-neutral-700'
                                      }`}
                                  >
                                    ${val}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* Actions Row */}
                    <div className="mt-8 border-t border-border/40 pt-6 flex justify-between gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleClearData}
                        className="clear-data-btn w-1/3"
                      >CLEAR DATA</Button>
                      <Button
                        type="button"
                        onClick={handleAddAllBets}
                        className="bet-add-btn-green w-2/3"
                      >
                        ADD BET +
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Cart Section */}
              <div className="lg:col-span-1">
                <Card className="bg-fortune-card border border-border/60 sticky top-24">
                  <CardContent className="p-6 flex flex-col justify-between min-h-[450px]">
                    <div>
                      <h3 className="font-black text-2xl text-white border-b border-border pb-3 mb-4">
                        Total Bets View ({groupedCart.length})
                      </h3>

                      {cart.length === 0 ? (
                        <div className="text-center py-12 flex flex-col items-center justify-center">
                          <Ticket className="size-12 text-primary/60 mb-3" />
                          <p className="text-muted-foreground text-sm font-semibold">No bets added to card yet.</p>
                          <p className="text-xs text-muted-foreground/50 mt-1">Configure options on the left and click "Add Bet".</p>
                        </div>
                      ) : (
                        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-neutral-800">
                          {groupedCart.map((group, idx) => {
                            const groupItems = cart.filter(c => c.batchId === group.batchId);
                            const itemsByDraw = groupItems.reduce((acc, item) => {
                              if (!acc[item.drawTime]) acc[item.drawTime] = [];
                              acc[item.drawTime].push(item);
                              return acc;
                            }, {} as Record<string, typeof cart>);

                            return (
                              <div key={group.batchId} className="animate-fadeIn">
                                <div className="flex items-center justify-between bg-primary/10 border border-primary/20 border-b-0 px-3 py-2 rounded-t-xl">
                                  <span className="text-[11px] font-bold text-primary px-1">Entry {idx + 1}</span>
                                  <button
                                    onClick={() => handleRemoveBatch(group.batchId)}
                                    className="text-muted-foreground hover:text-red-400 p-1"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </button>
                                </div>
                                <div className="bg-[#0d0d0d] border border-border/40 rounded-b-xl p-2.5">
                                  {Object.entries(itemsByDraw).map(([time, items], tIdx) => (
                                    <div key={time} className={tIdx > 0 ? "border-t border-border/30 pt-2 mt-2 relative" : "relative"}>
                                      <button
                                        onClick={() => handleRemoveDrawFromBatch ? handleRemoveDrawFromBatch(group.batchId, time) : undefined}
                                        className="absolute right-1 top-1 z-10 text-muted-foreground/40 hover:text-red-400 transition-colors"
                                        title="Remove this draw"
                                      >
                                        <X className="size-3.5" />
                                      </button>
                                      {(items as any[]).map((item: any) => (
                                        <div key={item.id} className="flex items-center justify-between text-[11px] py-1.5 px-1">
                                          <div className="flex items-center gap-2.5 w-[45%]">
                                            {item.gameName.toLowerCase().includes('cashpot') ? (
                                              <span className="flex items-center justify-center size-[22px] bg-white text-black rounded-full font-black text-[10px] shadow-sm">
                                                {item.number}
                                              </span>
                                            ) : item.gameName.toLowerCase().includes('mega') ? (
                                              <span className="size-[22px] bg-[#d4af37] rounded-full shadow-sm"></span>
                                            ) : item.gameName.toLowerCase().includes('monsta') ? (
                                              <span className="size-[22px] bg-[#ef4444] rounded-full shadow-sm"></span>
                                            ) : (
                                              <span className="size-[22px] bg-neutral-600 rounded-full shadow-sm"></span>
                                            )}
                                            <span className="font-bold text-foreground truncate">{item.gameName}</span>
                                          </div>
                                          <span className="text-muted-foreground w-[25%] text-left font-medium">
                                            {time.includes(',') ? time.split(',')[1].trim() : time}
                                          </span>
                                          <span className="font-extrabold text-foreground w-[30%] text-right pr-5">
                                            $ {item.amount.toFixed(2)}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>

                    <div className="border-t border-border pt-4 mt-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-muted-foreground text-sm font-bold">Grand Total:</span>
                        <span className="font-extrabold text-lg text-green-400">${cartTotal.toFixed(2)}</span>
                      </div>
                      <Button
                        disabled={cart.length === 0 || checkoutLoading}
                        onClick={handleCheckout}
                        size="lg"
                        className={`w-full font-extrabold text-[15px] uppercase tracking-widest transition-all rounded-lg ${cart.length === 0 || checkoutLoading
                          ? 'bg-muted border border-border text-muted-foreground cursor-not-allowed'
                          : 'bet-add-btn-green'
                          }`}
                      >
                        {checkoutLoading ? 'Processing...' : 'PLACE BETS & CHECKOUT'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>

            {/* Mobile Responsive Single Page View */}
            <div className="lg:hidden space-y-1 pb-20">
              {/* Draws selection */}
              <Card className="bg-fortune-card border border-border/60 py-0">
                <CardContent className="px-3 py-1">
                  <div className="flex justify-between items-center mb-1 pb-1 border-b border-border/40">
                    <span className="text-[11px] text-primary font-black uppercase tracking-wider">Draw Schedule</span>
                    <span className="text-xs text-primary font-bold border border-primary px-1.5 py-0.5 rounded">{selectedDrawTimes.length} Selected</span>
                  </div>
                  <Button
                    type="button"
                    onClick={() => {
                      setTempSelectedDrawTimes(selectedDrawTimes)
                      setIsDrawModalOpen(true)
                    }}
                    className="w-full py-2 mt-1.5 bg-primary text-primary-foreground font-bold text-xs rounded-lg flex items-center justify-center gap-1.5"
                  >
                    <Clock className="size-3.5" />
                    Select Draw Times
                  </Button>
                  {selectedDrawTimes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5 max-h-[70px] overflow-y-auto p-1.5 bg-[#0a0a0a] border border-border/40 rounded-lg">
                      {selectedDrawTimes.map(time => (
                        <span
                          key={time}
                          className="px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary font-bold text-[10px] rounded flex items-center gap-1"
                        >
                          {time.split(',')[1]?.trim() || time}
                          <button
                            type="button"
                            onClick={() => setSelectedDrawTimes(prev => prev.filter(t => t !== time))}
                            className="text-primary/70 hover:text-primary transition-colors font-black text-[10px]"
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Pick Number */}
              <Card className="bg-fortune-card border border-border/60 py-0">
                <CardContent className="px-3 py-1">
                  <div className="flex items-center justify-between gap-2.5">
                    <h3 className="lottery-heading-white shrink-0">PICK YOUR BET NUMBER</h3>
                    <button
                      type="button"
                      onClick={() => {
                        if (selectedDrawTimes.length === 0) {
                          showAlert('Please select draw time(s) first.')
                          return
                        }
                        setTempSelectedNumber(selectedNumber)
                        setShowNumberGrid(!showNumberGrid)
                      }}
                      className="flex-1 px-2.5 py-1 flex items-center justify-between transition-all min-w-0 selected-number-dropdown"
                    >
                      <span className={`truncate text-xs ${selectedNumber ? 'text-primary font-extrabold' : 'text-muted-foreground'}`}>
                        {selectedNumber ? `#${selectedNumber}` : 'Select ...'}
                      </span>
                      {showNumberGrid ? <ChevronUp className="size-3.5 shrink-0 ml-1" /> : <ChevronDown className="size-3.5 shrink-0 ml-1" />}
                    </button>
                  </div>

                  {showNumberGrid && (
                    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                      <div className="bg-fortune-card border border-border/60 rounded-2xl w-full max-w-sm p-6 flex flex-col relative animate-fadeIn">
                        <h3 className="font-black text-2xl text-white mb-4">Pick your Bet Number</h3>
                        <div className="grid grid-cols-6 gap-1.5 mb-6 max-h-[50vh] overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-neutral-800">
                          {['0', '00', ...Array.from({ length: 36 }, (_, i) => String(i + 1).padStart(2, '0'))].map((numStr) => {
                            const isSelected = tempSelectedNumber === numStr
                            return (
                              <button
                                key={numStr}
                                type="button"
                                onClick={() => setTempSelectedNumber(numStr)}
                                className={`aspect-square rounded-lg flex items-center justify-center font-bold text-sm border transition-all ${isSelected
                                  ? 'border-primary bg-primary text-primary-foreground font-black shadow-[0_0_15px_rgba(224,172,44,0.3)] scale-105'
                                  : 'border-neutral-800 bg-[#0d0d0d] text-white/90 hover:border-primary/50 hover:text-white'
                                  }`}
                              >
                                {numStr}
                              </button>
                            )
                          })}
                        </div>
                        <div className="flex justify-end gap-3 mt-auto pt-4 border-t border-border/40">
                          <Button variant="outline" onClick={() => setShowNumberGrid(false)} className="border-neutral-800 bg-transparent text-muted-foreground hover:bg-neutral-900 rounded-xl">Cancel</Button>
                          <Button onClick={() => { setSelectedNumber(tempSelectedNumber); setShowNumberGrid(false); }} className="bet-add-btn-green text-fortune-navy font-bold rounded-xl gold-glow hover:opacity-90">Done</Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Enter Bet Amounts */}
              <Card className="bg-fortune-card border border-border/60 py-0 mt-1">
                <CardContent className="px-3 py-1 space-y-1">
                  <h3 className="font-black text-[11px] text-foreground tracking-wider uppercase">ENTER YOUR BET AMOUNT</h3>
                  <div className="grid grid-cols-3 gap-1.5">
                    {config.games.map((game: { id: string; name: string; presets: string[] }, index: number) => {
                      const amount = betAmounts[game.id] || ''
                      const warning = amountInputWarnings[game.id] || getBetAmountWarning(game.id, amount)
                      let isDisabled = false;
                      if (index > 0) {
                        const prevGameId = config.games[index - 1].id;
                        const prevAmount = parseFloat(betAmounts[prevGameId] || '0');
                        isDisabled = isNaN(prevAmount) || prevAmount <= 0;
                      }

                      return (
                        <div key={game.id} className="flex flex-col space-y-1">
                          <span className={`text-[9px] font-bold text-center ${isDisabled ? 'text-muted-foreground/50' : 'text-foreground'}`}>
                            {game.name}
                          </span>
                          <div className={`flex items-center bg-[#0d0d0d] border rounded-md py-1 px-1.5 transition-all ${isDisabled ? 'border-primary/20 opacity-40 cursor-not-allowed' : 'border-primary/50'}`}>
                            <span className="text-muted-foreground text-xs font-bold mr-1">$</span>
                            <input
                              type="text"
                              inputMode="none"
                              readOnly
                              placeholder="0.00"
                              value={amount}
                              disabled={isDisabled}
                              onClick={(e) => {
                                if (!isDisabled) {
                                  e.preventDefault();
                                  if (!selectedNumber) {
                                    showAlert('Please select draw time(s) and bet number first.');
                                    return;
                                  }
                                  setTempBetAmount(betAmounts[game.id] || '');
                                  setEditingGameAmount(game.id);
                                }
                              }}
                              className={`bg-transparent w-full outline-none text-xs font-bold cursor-pointer ${isDisabled ? 'text-muted-foreground cursor-not-allowed' : 'text-foreground'}`}
                            />
                          </div>
                          <button
                            type="button"
                            disabled={isDisabled}
                            onClick={() => {
                              if (!selectedNumber) {
                                showAlert('Please select draw time(s) and bet number first.')
                                return
                              }
                              setTempBetAmount(betAmounts[game.id] || '')
                              setEditingGameAmount(game.id)
                            }}
                            className={`rounded-md py-1 text-[10px] font-bold flex items-center justify-center gap-1 transition-all ${isDisabled
                              ? 'add-sub-btn-disabled'
                              : 'add-sub-btn-gold'}`}
                          >+ ADD</button>
                          {warning && !isDisabled && (
                            <p className="text-red-400 text-[10px] font-semibold leading-tight">{warning}</p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Fixed Bottom Action Buttons */}
              <div className="fixed bottom-[65px] sm:bottom-[80px] left-3 right-3 sm:left-6 sm:right-6 z-40 bg-[#0c0c0c]/95 backdrop-blur-xl border border-border/40 rounded-xl shadow-[0_-10px_30px_rgba(0,0,0,0.8)] p-2 sm:p-3 flex flex-col gap-1.5 sm:gap-2 animate-slideUp">
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClearData}
                    className="clear-data-btn w-1/3"
                  >CLEAR DATA</Button>
                  <Button
                    type="button"
                    onClick={handleAddAllBets}
                    className="bet-add-btn-green w-2/3"
                  >
                    ADD BET +
                  </Button>
                </div>

                <Button
                  onClick={() => setShowCartModal(true)}
                  className="total-bets-btn-black w-full"
                >
                  Total Bets View ({groupedCart.length})
                </Button>
              </div>

              {/* Custom Amount Pad Popup */}
              {editingGameAmount && (
                <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="bg-fortune-card border border-border/60 rounded-3xl w-full max-w-[300px] p-5 flex flex-col relative animate-fadeIn shadow-2xl">
                    {(() => {
                      const popupWarning = getBetAmountWarning(editingGameAmount, tempBetAmount)
                      return (
                        <>
                          <h3 className="font-extrabold text-base text-foreground mb-0.5 tracking-wide">
                            {config.games.find((g: any) => g.id === editingGameAmount)?.name}
                          </h3>
                          <p className="text-muted-foreground text-[10px] mb-3">Enter the Amount</p>

                          <div className="bg-[#0d0d0d] border border-primary/30 rounded-xl px-4 py-3 text-lg font-bold text-primary mb-4 flex items-center shadow-inner relative">
                            <span className="text-primary/70 mr-2">$</span>
                            {tempBetAmount || '0.00'}
                            {popupWarning && (
                              <p className="absolute -bottom-5 left-0 text-red-400 text-[9px] font-semibold">{popupWarning}</p>
                            )}
                          </div>

                          <div className="flex gap-2 mb-4 mt-2">
                            {config.games.find((g: any) => g.id === editingGameAmount)?.presets.map((val: string) => (
                              <button
                                key={val}
                                type="button"
                                onClick={() => setTempBetAmount(val)}
                                className="px-3 py-1.5 bg-[#0d0d0d] border border-primary/30 text-foreground font-bold rounded-lg text-[10px] hover:border-primary transition-colors"
                              >
                                $ {val}
                              </button>
                            ))}
                          </div>

                          {(() => {
                            const handleKeypadPress = (val: string) => {
                              let newVal = tempBetAmount;
                              if (val === 'clear') {
                                newVal = '';
                              } else if (val === '.') {
                                if (!newVal.includes('.')) newVal += '.';
                              } else {
                                newVal += val;
                              }
                              
                              const game = config.games.find((g: any) => g.id === editingGameAmount);
                              if (game?.presets && game.presets.length > 0) {
                                const maxAllowed = Math.max(...game.presets.map(Number));
                                if (newVal !== '' && parseFloat(newVal) > maxAllowed) {
                                  newVal = maxAllowed.toString();
                                }
                              }
                              setTempBetAmount(newVal);
                            };
                            
                            return (
                              <div className="grid grid-cols-4 gap-1.5 mb-5">
                                {/* Row 1 */}
                                <button onClick={() => handleKeypadPress('1')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">1</button>
                                <button onClick={() => handleKeypadPress('2')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">2</button>
                                <button onClick={() => handleKeypadPress('3')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">3</button>
                                <button onClick={() => handleKeypadPress('.')} className="bg-transparent border border-neutral-800 rounded-xl text-2xl font-bold text-foreground py-3 row-span-2 hover:bg-neutral-900 transition-colors">.</button>

                                {/* Row 2 */}
                                <button onClick={() => handleKeypadPress('4')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">4</button>
                                <button onClick={() => handleKeypadPress('5')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">5</button>
                                <button onClick={() => handleKeypadPress('6')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">6</button>

                                {/* Row 3 */}
                                <button onClick={() => handleKeypadPress('7')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">7</button>
                                <button onClick={() => handleKeypadPress('8')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">8</button>
                                <button onClick={() => handleKeypadPress('9')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 hover:bg-neutral-900 transition-colors">9</button>
                                <button onClick={() => handleKeypadPress('clear')} className="bg-transparent border border-neutral-800 rounded-xl text-xs font-bold text-red-400 py-3 row-span-2 hover:bg-neutral-900 transition-colors">Clear</button>

                                {/* Row 4 */}
                                <button onClick={() => handleKeypadPress('0')} className="bg-transparent border border-neutral-800 rounded-xl text-lg font-bold text-foreground py-3 col-span-3 hover:bg-neutral-900 transition-colors">0</button>
                              </div>
                            );
                          })()}

                          <div className="flex justify-between items-center gap-3">
                            <button type="button" onClick={() => setEditingGameAmount(null)} className="w-1/2 bg-transparent text-muted-foreground text-xs hover:text-foreground font-extrabold pb-1">Cancel</button>
                            <button type="button" onClick={() => { updateBetAmount(editingGameAmount, tempBetAmount); setEditingGameAmount(null); }} className="w-1/2 bet-add-btn-green text-fortune-navy text-sm font-bold py-3.5 rounded-xl gold-glow transition-all">Done</button>
                          </div>
                        </>
                      )
                    })()}
                  </div>
                </div>
              )}

              {/* Full Screen Cart View on Mobile */}
              {showCartModal && (
                <div className="fixed inset-0 z-[110] bg-[#0a0a0a] sm:bg-black/80 sm:backdrop-blur-sm flex sm:items-center sm:justify-center animate-slideUp">
                  <div className="bg-fortune-card sm:border sm:border-border/60 sm:rounded-2xl w-full sm:max-w-md h-full sm:h-auto sm:max-h-[85vh] flex flex-col relative">
                    <div className="p-4 border-b border-border/40 flex justify-between items-center bg-[#0d0d0d] sm:rounded-t-2xl">
                      <h3 className="font-black text-lg text-foreground tracking-wide flex items-center gap-2">
                        <Ticket className="size-5 text-primary" /> Total Bets ({groupedCart.length})
                      </h3>
                      <button onClick={() => setShowCartModal(false)} className="bg-neutral-900 p-1.5 rounded-full text-muted-foreground hover:text-white transition-colors">
                        <X className="size-5" />
                      </button>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800 bg-[#0a0a0a]">
                      {cart.length === 0 ? (
                        <div className="text-center py-20 flex flex-col items-center justify-center">
                          <Ticket className="size-12 text-primary/60 mb-4" />
                          <p className="text-muted-foreground text-sm font-semibold">No bets added to cart yet.</p>
                          <p className="text-xs text-muted-foreground/50 mt-1">Configure options and click "Add Bet".</p>
                        </div>
                      ) : (
                        <div className="space-y-4 pr-1">
                          {groupedCart.map((group, idx) => {
                            const groupItems = cart.filter(c => c.batchId === group.batchId);
                            const itemsByDraw = groupItems.reduce((acc, item) => {
                              if (!acc[item.drawTime]) acc[item.drawTime] = [];
                              acc[item.drawTime].push(item);
                              return acc;
                            }, {} as Record<string, typeof cart>);

                            return (
                              <div key={group.batchId} className="animate-fadeIn">
                                <div className="flex items-center justify-between bg-primary/10 border border-primary/20 border-b-0 px-3 py-2 rounded-t-xl">
                                  <span className="text-[11px] font-bold text-primary px-1">Entry {idx + 1}</span>
                                  <button
                                    onClick={() => handleRemoveBatch(group.batchId)}
                                    className="text-muted-foreground hover:text-red-400 p-1"
                                  >
                                    <Trash2 className="size-3.5" />
                                  </button>
                                </div>
                                <div className="bg-[#0d0d0d] border border-border/40 rounded-b-xl p-2.5">
                                  {Object.entries(itemsByDraw).map(([time, items], tIdx) => (
                                    <div key={time} className={tIdx > 0 ? "border-t border-border/30 pt-2 mt-2 relative" : "relative"}>
                                      <button
                                        onClick={() => handleRemoveDrawFromBatch ? handleRemoveDrawFromBatch(group.batchId, time) : undefined}
                                        className="absolute right-1 top-1 z-10 text-muted-foreground/40 hover:text-red-400 transition-colors"
                                        title="Remove this draw"
                                      >
                                        <X className="size-3.5" />
                                      </button>
                                      {(items as any[]).map((item: any) => (
                                        <div key={item.id} className="flex items-center justify-between text-[11px] py-1.5 px-1">
                                          <div className="flex items-center gap-2.5 w-[45%]">
                                            {item.gameName.toLowerCase().includes('cashpot') ? (
                                              <span className="flex items-center justify-center size-[22px] bg-white text-black rounded-full font-black text-[10px] shadow-sm">
                                                {item.number}
                                              </span>
                                            ) : item.gameName.toLowerCase().includes('mega') ? (
                                              <span className="size-[22px] bg-[#d4af37] rounded-full shadow-sm"></span>
                                            ) : item.gameName.toLowerCase().includes('monsta') ? (
                                              <span className="size-[22px] bg-[#ef4444] rounded-full shadow-sm"></span>
                                            ) : (
                                              <span className="size-[22px] bg-neutral-600 rounded-full shadow-sm"></span>
                                            )}
                                            <span className="font-bold text-foreground truncate">{item.gameName}</span>
                                          </div>
                                          <span className="text-muted-foreground w-[25%] text-left font-medium">
                                            {time.includes(',') ? time.split(',')[1].trim() : time}
                                          </span>
                                          <span className="font-extrabold text-foreground w-[30%] text-right pr-5">
                                            $ {item.amount.toFixed(2)}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>

                    <div className="p-4 border-t border-border/40 bg-[#0d0d0d] sm:rounded-b-2xl pb-safe">
                      <div className="flex justify-between items-center mb-4 px-1">
                        <span className="text-muted-foreground text-sm font-bold">Grand Total:</span>
                        <span className="font-black text-2xl text-green-400">${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          onClick={() => setShowCartModal(false)}
                          className="flex-1 h-[54px] border-primary/40 bg-primary/5 text-primary text-sm font-extrabold rounded-xl hover:bg-primary/20 hover:text-primary transition-colors"
                        >
                          + Add More
                        </Button>
                        <Button
                          disabled={cart.length === 0 || checkoutLoading}
                          onClick={() => {
                            handleCheckout();
                          }}
                          className={`flex-[1.2] h-[54px] font-extrabold text-[15px] uppercase tracking-wider rounded-lg transition-all ${cart.length === 0 || checkoutLoading
                            ? 'bg-muted border border-border text-muted-foreground cursor-not-allowed'
                            : 'bet-add-btn-green'
                            }`}
                        >
                          {checkoutLoading ? 'Processing...' : 'PLACE BETS'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
          )}
          </div>
        )}

        {/* PRIZE STRUCTURE */}
        {activeTab === 'prize' && (
          <Card className="lottery-card-container">
            <CardContent className="p-8">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground mb-6">Prize Payout Structure</h2>

              <div className="space-y-4">
                {(priceData?.gameDetails || lotteryData?.gameDetails) ? (
                  (priceData?.gameDetails || lotteryData?.gameDetails).map((game: any, idx: number) => {
                    const numStr = String(idx + 1).padStart(2, '0')

                    const payouts: { label?: string; value: any }[] = []
                    if (game.bet_amount_monsta !== undefined && game.bet_amount_monsta !== null) {
                      payouts.push({ label: 'Without Mega', value: game.bet_amount })
                      payouts.push({ label: 'With Mega', value: game.bet_amount_monsta })
                    } else {
                      payouts.push({ label: 'Straight Match', value: game.bet_amount })
                    }

                    return (
                      <div key={game.game_id} className="bg-background/40 border border-neutral-900 rounded-2xl p-5 space-y-4">
                        <div className="flex items-center justify-between border-b border-neutral-900/60 pb-3">
                          <div className="flex items-center gap-4">
                            <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center font-extrabold text-sm text-primary shrink-0">
                              {numStr}
                            </div>
                            <h4 className="font-extrabold text-base text-foreground">{game.game_name}</h4>
                          </div>
                          <span className="text-[10px] text-muted-foreground/60 uppercase font-black tracking-widest">Payout Details</span>
                        </div>

                        <div className="space-y-3">
                          {payouts.map((p, pIdx) => (
                            <div key={pIdx} className="flex justify-between items-start gap-4 text-sm py-1 border-b border-border/5 last:border-b-0">
                              <span className="text-xs text-muted-foreground font-semibold shrink-0">
                                {p.label}
                              </span>
                              <span className="font-extrabold text-primary text-right break-all">
                                Bet Amount x {p.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <p className="text-center text-muted-foreground py-4">No prize details available.</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* HOW TO PLAY */}
        {activeTab === 'how' && (
          <Card className="lottery-card-container">
            <CardContent className="p-8 space-y-6">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground">How to Play {config.name}</h2>
              {howToPlayData ? (
                <div 
                  className="text-muted-foreground text-base whitespace-pre-wrap leading-relaxed how-to-play-content"
                  dangerouslySetInnerHTML={{ __html: howToPlayData }}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  {[
                    { step: '01', title: 'Choose Numbers', desc: 'Select 0, 00, or 01 to 36. Use grid selections.', icon: <Hash className="size-4 text-primary" /> },
                    { step: '02', title: 'Select Draw Times', desc: 'Decide which draw times you want to play.', icon: <Clock className="size-4 text-primary" /> },
                    { step: '03', title: 'Choose Options & Bet', desc: 'Pick a bet type and enter your bet amount.', icon: <Ticket className="size-4 text-primary" /> },
                  ].map((s) => (
                    <div key={s.step} className="p-5 border border-border rounded-xl bg-white/[0.02]">
                      <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                        {s.icon}
                      </div>
                      <h4 className="font-extrabold text-lg text-foreground mb-2">{s.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* SOLD OUT */}
        {activeTab === 'recent' && (
          <RecentDrawsTab
            lotteryId={lotteryId || '1'}
            isMonstaEnabled={priceData?.customer_monstaball !== false && Boolean(config.games?.some((g: any) => g.name.toLowerCase().includes('monsta')))}
            isMegaEnabled={Boolean(config.games?.some((g: any) => g.name.toLowerCase().includes('mega')))}
          />
        )}

        {activeTab === 'soldout' && (
          <Card className="lottery-card-container">
            <CardContent className="p-8">
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground mb-4">Number & Game Limits</h2>
              <p className="text-muted-foreground text-base mb-6">
                View the remaining bet limits for each number and game mode for the selected draw time.
              </p>

              <div className="mb-8 flex items-center gap-4">
                <span className="text-sm font-bold text-muted-foreground uppercase">Select Draw Time:</span>
                <select
                  value={selectedSoldOutTime}
                  onChange={(e) => setSelectedSoldOutTime(e.target.value)}
                  className="bg-background border border-border rounded-xl px-4 py-2.5 text-foreground text-sm font-semibold focus:outline-none focus:border-primary"
                >
                  <option value="">-- Choose Draw Time --</option>
                  {getSoldOutDrawOptions().map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              {!selectedSoldOutTime ? (
                <p className="text-muted-foreground text-sm italic">
                  Please select a draw time to view number and game limits.
                </p>
              ) : soldOutList.length === 0 ? (
                <p className="text-muted-foreground text-sm italic">
                  No limit data found for this draw time.
                </p>
              ) : (
                <div className="space-y-8 animate-fadeIn">
                  {/* Game Mode Limits */}
                  {((megaballLimit !== undefined && megaballLimit !== null) || (monstaballLimit !== undefined && monstaballLimit !== null)) && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Special Bet Limits</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {megaballLimit !== undefined && megaballLimit !== null && (
                          <div className="p-4 border border-border rounded-xl bg-white/[0.02] flex justify-between items-center">
                            <div>
                              <h4 className="font-bold text-sm text-foreground">Megaball Bet Limit</h4>
                              <p className="text-[10px] text-muted-foreground">Remaining amount allowed</p>
                            </div>
                            <span className={`px-3 py-1 font-bold rounded-lg text-xs border ${
                              megaballLimit === 'Sold Out' || Number(megaballLimit) <= 0
                                ? 'border-red-500/30 bg-red-500/10 text-red-400'
                                : 'border-green-500/30 bg-green-500/10 text-green-400'
                            }`}>
                              {megaballLimit === 'Sold Out' || Number(megaballLimit) <= 0 ? 'SOLD OUT' : `$${megaballLimit}`}
                            </span>
                          </div>
                        )}
                        {monstaballLimit !== undefined && monstaballLimit !== null && (
                          <div className="p-4 border border-border rounded-xl bg-white/[0.02] flex justify-between items-center">
                            <div>
                              <h4 className="font-bold text-sm text-foreground">Monstaball Bet Limit</h4>
                              <p className="text-[10px] text-muted-foreground">Remaining amount allowed</p>
                            </div>
                            <span className={`px-3 py-1 font-bold rounded-lg text-xs border ${
                              monstaballLimit === 'Sold Out' || Number(monstaballLimit) <= 0
                                ? 'border-red-500/30 bg-red-500/10 text-red-400'
                                : 'border-green-500/30 bg-green-500/10 text-green-400'
                            }`}>
                              {monstaballLimit === 'Sold Out' || Number(monstaballLimit) <= 0 ? 'SOLD OUT' : `$${monstaballLimit}`}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Numbers Grid */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Number Bet Limits</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                      {soldOutList.map((item: any) => {
                        const isSoldOut = item.remaining_bet === 'Sold Out' || Number(item.remaining_bet) <= 0;
                        return (
                          <div
                            key={item.ticket_number}
                            className={`p-3 border rounded-xl flex flex-col items-center justify-between text-center transition-all bg-[#0a0a0a] ${
                              isSoldOut
                                ? 'border-red-500/30 hover:border-red-500/50'
                                : 'border-border/60 hover:border-primary/40'
                            }`}
                          >
                            <span className={`text-base font-black ${isSoldOut ? 'text-red-400' : 'text-foreground'}`}>
                              #{item.ticket_number}
                            </span>
                            <span className={`text-xs font-bold mt-1.5 ${
                              isSoldOut ? 'text-red-400/90' : 'text-primary'
                            }`}>
                              {isSoldOut ? 'SOLD OUT' : `$${item.remaining_bet}`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

      </div>

      {/* Draw Times Selector Modal for Money Time */}
      {isDrawModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <Card className="max-w-md w-full bg-fortune-card border border-border/60 shadow-2xl rounded-2xl overflow-hidden">
            <CardContent className="p-6 md:p-8 space-y-6">

              {/* Header: Title and Select All */}
              <div className="flex justify-between items-center border-b border-border/40 pb-4">
                <div className="flex flex-col">
                  <span className="text-lg font-extrabold text-foreground tracking-wide">Select Draw Times</span>
                </div>

                {/* Select All Toggle Switch */}
                {activeHourTab && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-muted-foreground">Select All</span>
                    <button
                      type="button"
                      onClick={() => {
                        const activeGroup = groups.find((g: { key: string } | null) => g?.key === activeHourTab) as { draws: { fullTime: string }[] } | undefined;
                        const validFullTimes = activeGroup?.draws
                          .map((d: { fullTime: string }) => d.fullTime)
                          .filter((ft: string) => !isMoneyTimeDrawPassed(ft)) || [];
                        const isAllSelected = validFullTimes.length > 0 && validFullTimes.every((ft: string) => tempSelectedDrawTimes.includes(ft));

                        if (isAllSelected) {
                          setTempSelectedDrawTimes(prev => prev.filter((ft: string) => !validFullTimes.includes(ft)));
                        } else {
                          setTempSelectedDrawTimes(prev => {
                            const next = [...prev];
                            validFullTimes.forEach((ft: string) => {
                              if (!next.includes(ft)) next.push(ft);
                            });
                            return next;
                          });
                        }
                      }}
                      className={`w-11 h-6 rounded-full transition-all relative outline-none flex items-center ${activeHourTab && ((groups.find((g: { key: string } | null) => g?.key === activeHourTab) as { draws: { fullTime: string }[] } | undefined)?.draws
                          .map((d: { fullTime: string }) => d.fullTime)
                          .filter((ft: string) => !isMoneyTimeDrawPassed(ft)) || []).length > 0 && ((groups.find((g: { key: string } | null) => g?.key === activeHourTab) as { draws: { fullTime: string }[] } | undefined)?.draws
                          .map((d: { fullTime: string }) => d.fullTime)
                          .filter((ft: string) => !isMoneyTimeDrawPassed(ft)) || []).every((ft: string) => tempSelectedDrawTimes.includes(ft))
                        ? 'bg-primary'
                        : 'bg-[#0d0d0d] border border-neutral-800'
                        }`}
                    >
                      <span
                        className={`absolute size-4.5 rounded-full bg-white transition-all shadow-md ${activeHourTab && ((groups.find((g: { key: string } | null) => g?.key === activeHourTab) as { draws: { fullTime: string }[] } | undefined)?.draws
                          .map((d: { fullTime: string }) => d.fullTime)
                          .filter((ft: string) => !isMoneyTimeDrawPassed(ft)) || []).length > 0 && ((groups.find((g: { key: string } | null) => g?.key === activeHourTab) as { draws: { fullTime: string }[] } | undefined)?.draws
                          .map((d: { fullTime: string }) => d.fullTime)
                          .filter((ft: string) => !isMoneyTimeDrawPassed(ft)) || []).every((ft: string) => tempSelectedDrawTimes.includes(ft))
                          ? 'left-[22px]'
                          : 'left-1'
                          }`}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Hour Selection Slots (Horizontal Scroll) */}
              <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-neutral-800">
                {groups.map((group: { key: string; label: string; draws: any[] } | null) => {
                  if (!group) return null;
                  const isActive = activeHourTab === group.key;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      onClick={() => setActiveHourTab(group.key)}
                      className={`px-4 py-3 text-xs font-bold rounded-xl border whitespace-nowrap transition-all ${isActive
                        ? 'bg-primary border-primary text-primary-foreground shadow-[0_0_10px_rgba(224,172,44,0.3)]'
                        : 'bg-[#0d0d0d] border-neutral-800 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                        }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>

              {/* Draws Grid */}
              <div className="max-h-[260px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-neutral-800">
                <div className="grid grid-cols-4 gap-2">
                  {(groups.find((g: { key: string } | null) => g?.key === activeHourTab) as { draws: any[] } | undefined)?.draws.map((draw: any) => {
                    const isSelected = tempSelectedDrawTimes.includes(draw.fullTime);
                    const isPassed = isMoneyTimeDrawPassed(draw.fullTime);
                    return (
                      <button
                        key={draw.id}
                        type="button"
                        disabled={isPassed}
                        onClick={() => {
                          if (isSelected) {
                            setTempSelectedDrawTimes(prev => prev.filter(ft => ft !== draw.fullTime));
                          } else {
                            setTempSelectedDrawTimes(prev => [...prev, draw.fullTime]);
                          }
                        }}
                        className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                          isPassed
                            ? 'border-neutral-800 bg-neutral-950/50 text-muted-foreground/50 cursor-not-allowed'
                            : isSelected
                            ? 'bg-primary/20 border-primary text-primary'
                            : 'bg-[#0d0d0d] border-neutral-800 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                        }`}
                      >
                        {draw.time}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex gap-4 border-t border-border/40 pt-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDrawModalOpen(false)}
                  className="flex-1 py-3 border-neutral-800 bg-transparent text-muted-foreground text-xs font-extrabold uppercase tracking-wider rounded-xl hover:bg-neutral-900"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setSelectedDrawTimes(tempSelectedDrawTimes);
                    setIsDrawModalOpen(false);
                  }}
                  className="flex-1 py-3 bg-[#468a35] hover:bg-[#3a7526] text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-sm border border-white"
                >
                  Done
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    
      {alertModal.isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[110] flex items-center justify-center p-4">
          <Card className="max-w-sm w-full bg-fortune-card border border-primary/30 rounded-2xl overflow-hidden shadow-2xl animate-fadeIn">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto text-primary shadow-[0_0_15px_rgba(224,172,44,0.15)]">
                <Info className="size-6 text-primary" strokeWidth={2.5} />
              </div>
              <p className="text-foreground text-sm font-semibold leading-relaxed">
                {alertModal.message}
              </p>
              {alertModal.isLoginRedirect ? (
                <div className="flex gap-3 w-full">
                  <Button
                    type="button"
                    onClick={() => setAlertModal({ isOpen: false, message: '', isLoginRedirect: false })}
                    variant="outline"
                    className="flex-1 py-2.5 border-neutral-800 text-muted-foreground font-bold rounded-xl hover:bg-neutral-900"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setAlertModal({ isOpen: false, message: '', isLoginRedirect: false });
                      navigate('login');
                    }}
                    className="flex-1 py-2.5 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all gold-glow"
                  >
                    Login
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  onClick={() => setAlertModal({ isOpen: false, message: '', isLoginRedirect: false })}
                  className="w-full py-2.5 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all gold-glow"
                >
                  OK
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
      </div>
  )
}
