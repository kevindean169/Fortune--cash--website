import { useSearchParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Hash, Trophy, Clock, Zap,
  Star, Target, Info, HelpCircle, TrendingUp, Shield, ChevronDown, ChevronUp
} from 'lucide-react'
import { useState, useEffect } from 'react'

/* ─── Per-game static knowledge base ─────────────────────────── */
interface BetOption {
  name: string
  description: string
  color: string
}

interface LotteryInfoData {
  key: string
  name: string
  type: string
  tagline: string
  accentColor: string
  glowColor: string
  logoSrc: string
  numberRange: { from: number; to: number; label: string }
  howManyNumbers: number | string
  drawFrequency: string
  betOptions: BetOption[]
  howToPlay: { step: string; title: string; desc: string }[]
  winningRules: { rule: string; desc: string; icon: React.ReactNode }[]
  tips: string[]
  faq: { q: string; a: string }[]
}

const INFO_MAP: Record<string, LotteryInfoData> = {
  cashpot: {
    key: 'cashpot',
    name: 'Jamaica Cashpot',
    type: 'Cashpot',
    tagline: 'Pick one number 01–36 and add Mega & Monsta balls for bigger prizes',
    accentColor: '#e0ac2c',
    glowColor: 'rgba(224,172,44,0.25)',
    logoSrc: '/cashpot_logo.png?v=6',
    numberRange: { from: 1, to: 36, label: '01 – 36' },
    howManyNumbers: 1,
    drawFrequency: 'Multiple times daily',
    betOptions: [
      {
        name: 'Cashpot',
        description: 'Standard bet on your chosen number. Win if it matches the draw.',
        color: '#e0ac2c',
      },
      {
        name: 'Megaball',
        description: 'Extra side bet added on top of Cashpot. Cannot exceed Cashpot amount.',
        color: '#e0ac2c',
      },
      {
        name: 'Monstaball',
        description: 'Add-on bet placed after Megaball. Cannot exceed your Megaball or Cashpot stake.',
        color: '#d4a017',
      },
    ],
    howToPlay: [
      { step: '01', title: 'Choose Your Number', desc: 'Pick any number from 01 to 36. You can type it directly or select it from the number grid.' },
      { step: '02', title: 'Select Draw Times', desc: 'Choose one or more upcoming draw slots. Your bet applies to every selected draw.' },
      { step: '03', title: 'Set Bet Amounts', desc: 'Enter your Cashpot stake. Optionally add Megaball and/or Monstaball amounts (each ≤ prior tier).' },
      { step: '04', title: 'Add to Bet Slip & Place Bets', desc: 'Tap "Add Bet +", review your bet slip, and place your bets. Winnings credit to your wallet once results are confirmed.' },
    ],
    winningRules: [
      {
        rule: 'Cashpot Win',
        desc: 'Your chosen number matches the winning draw number exactly.',
        icon: <Trophy className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Megaball Win',
        desc: 'You placed a Megaball side-bet and the Megaball is drawn alongside the regular draw.',
        icon: <Star className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Monstaball Win',
        desc: 'You placed a Monstaball bet and the Monstaball is drawn alongside the regular draw.',
        icon: <Zap className="size-5 text-[#d4a017]" />,
      },
    ],
    tips: [
      'You must place a Cashpot bet before adding Megaball or Monstaball.',
      'Your Megaball bet cannot exceed your Cashpot amount.',
      'Your Monstaball bet cannot exceed either your Cashpot or Megaball amount.',
      'Each draw slot is independent — select multiple for more chances.',
      'Remaining bet limits per number may apply; the system shows warnings in real-time.',
    ],
    faq: [
      { q: 'Can I bet on the same number for all draws?', a: 'Yes! Simply select multiple draw time slots and one number — all slots will carry the same bet.' },
      { q: 'What happens if a draw time passes while I have bets in my cart?', a: 'Passed draw times are automatically removed from your cart and you are alerted. Your remaining bets are unaffected.' },
      { q: 'Are there rules for Megaball and Monstaball bets?', a: 'Yes — you must enter a Cashpot bet before adding Megaball, and a Megaball bet before adding Monstaball. Megaball cannot exceed your Cashpot stake, and Monstaball cannot exceed your Megaball or Cashpot stake for that draw.' },
      { q: 'Are winnings paid instantly?', a: 'Yes, winnings are credited to your Fortune wallet balance the moment results are confirmed.' },
    ],
  },

  'money-time': {
    key: 'money-time',
    name: 'Money Time',
    type: 'Cashpot Money Time',
    tagline: 'Fixed daily Cashpot draws with numbers 0, 00, and 01–36',
    accentColor: '#e0ac2c',
    glowColor: 'rgba(224,172,44,0.25)',
    logoSrc: '/moneytime_logo.png?v=6',
    numberRange: { from: 0, to: 36, label: '0, 00, 01 – 36' },
    howManyNumbers: 1,
    drawFrequency: 'Daily at fixed special time slots',
    betOptions: [
      {
        name: 'Cashpot',
        description: 'Standard bet on your chosen number (0, 00, or 01–36).',
        color: '#e0ac2c',
      },
      {
        name: 'Megaball',
        description: 'Side bet on the Megaball result. Cannot exceed Cashpot amount.',
        color: '#e0ac2c',
      },
      {
        name: 'Monstaball',
        description: 'Add-on bet placed after Megaball. Cannot exceed your Megaball or Cashpot stake.',
        color: '#d4a017',
      },
    ],
    howToPlay: [
      { step: '01', title: 'Pick Your Number', desc: 'Choose 0, 00, or any number from 01 to 36.' },
      { step: '02', title: 'Select a Money Time Slot', desc: 'Money Time draws run at dedicated daily slots. Select the upcoming slot(s).' },
      { step: '03', title: 'Set Bet Amounts', desc: 'Set your Cashpot amount, then optionally add Megaball and Monstaball.' },
      { step: '04', title: 'Add to Bet Slip & Place Bets', desc: 'Tap "Add Bet +" and place your bets. If your number is drawn, winnings land in your wallet once confirmed.' },
    ],
    winningRules: [
      {
        rule: 'Number Match',
        desc: 'Your selected number exactly matches the Money Time draw result.',
        icon: <Trophy className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Megaball Bonus',
        desc: 'Megaball is drawn and you had an active Megaball side-bet for that slot.',
        icon: <Star className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Monstaball Bonus',
        desc: 'Monstaball is drawn and you had an active Monstaball bet for that slot.',
        icon: <Zap className="size-5 text-[#d4a017]" />,
      },
    ],
    tips: [
      'Money Time follows Cashpot betting rules (with numbers 0, 00, and 01–36) at dedicated daily draw times.',
      'Bet limits are per-draw and reset for each new slot.',
      'You must enter a Cashpot bet before adding Megaball, and a Megaball bet before adding Monstaball.',
      'Check the Prize Structure tab on the game page to view live payout details for the selected draw.',
    ],
    faq: [
      { q: 'Is Money Time a separate game from Cashpot?', a: 'Yes — Money Time includes numbers 0, 00, and 01–36 and runs on dedicated daily time slots branded as Money Time.' },
      { q: 'Can I play both Cashpot and Money Time simultaneously?', a: 'Yes! They are independent draws. You can have active bets in both at the same time.' },
      { q: 'How do I know when the next Money Time draw is?', a: 'The countdown on the game card shows time to the next draw. You can also see available draw slots on the game page.' },
    ],
  },

  'pick-2-single': {
    key: 'pick-2-single',
    name: 'LaChica BIGPOT',
    type: 'LaChica BIGPOT',
    tagline: 'Pick one two-digit number from 00–99',
    accentColor: '#e0ac2c',
    glowColor: 'rgba(224,172,44,0.25)',
    logoSrc: '/lachica_bigpot.png',
    numberRange: { from: 0, to: 99, label: '00 – 99' },
    howManyNumbers: 1,
    drawFrequency: 'Daily and Weekly',
    betOptions: [
      {
        name: 'LaChica BIGPOT',
        description: 'Choose one two-digit number from 00 to 99. If your number matches the drawn result, you win.',
        color: '#e0ac2c',
      },
    ],
    howToPlay: [
      { step: '01', title: 'Enter Your Two-Digit Number', desc: 'Select or enter any number from 00 to 99. This is your LaChica BIGPOT bet.' },
      { step: '02', title: 'Choose Draw Times', desc: 'Select one or more upcoming draw slots. Your bet applies to each chosen draw.' },
      { step: '03', title: 'Set Bet Amount', desc: 'Enter your stake amount or choose from the available draw presets.' },
      { step: '04', title: 'Add to Bet Slip & Place Bets', desc: 'Review your bet slip and confirm. Winnings are credited to your wallet once results are confirmed.' },
    ],
    winningRules: [
      {
        rule: 'Number Match',
        desc: 'Your chosen two-digit number (00–99) matches the winning draw result exactly.',
        icon: <Target className="size-5 text-[#e0ac2c]" />,
      },
    ],
    tips: [
      'Numbers range from 00 to 99 — always enter as two digits (e.g., 05, not 5).',
      'You can bet on the same number across multiple draw slots in one checkout.',
      'Bet limits apply per number per draw — the game shows live remaining limits.',
      'Each draw is independent — a missed draw does not affect other selected slots.',
    ],
    faq: [
      { q: 'What is the difference between LaChica BIGPOT and Pick 2 Double?', a: 'LaChica BIGPOT lets you select one two-digit number (00–99) per bet. Pick 2 Double lets you choose two numbers (01–36) together on a single ticket.' },
      { q: 'Does "00" count as a valid number?', a: 'Yes — 00 through 09 are fully valid two-digit entries in LaChica BIGPOT.' },
      { q: 'Are winnings paid instantly?', a: 'Yes, winnings are credited to your Fortune wallet balance the moment results are confirmed.' },
    ],
  },

  'pick-2-double': {
    key: 'pick-2-double',
    name: 'Pick 2 Double',
    type: 'Pick 2 Double',
    tagline: 'Pick two numbers from 01–36 for Straight, Reverse, or Single-match wins',
    accentColor: '#e0ac2c',
    glowColor: 'rgba(224,172,44,0.25)',
    logoSrc: '/pick2_double.png?v=6',
    numberRange: { from: 1, to: 36, label: '01 – 36 (two numbers)' },
    howManyNumbers: 2,
    drawFrequency: 'Daily and Weekly',
    betOptions: [
      {
        name: 'Straight Match',
        description: 'Your Bet No. 1 and Bet No. 2 (01–36) match both drawn numbers in exact order.',
        color: '#e0ac2c',
      },
      {
        name: 'Reverse / Mix Match',
        description: 'Your two chosen numbers match both drawn numbers in reverse order.',
        color: '#d4a017',
      },
      {
        name: 'Single Digit Match',
        description: 'Applies when configured on the draw — one of your selected numbers matches the drawn result.',
        color: '#c79844',
      },
    ],
    howToPlay: [
      { step: '01', title: 'Select Bet No. 1', desc: 'Pick your first number from 01 to 36 using the grid or Quick Pick.' },
      { step: '02', title: 'Select Bet No. 2', desc: 'Pick your second number from 01 to 36 to pair with Bet No. 1.' },
      { step: '03', title: 'Select Draw Times & Stake', desc: 'Choose upcoming draw slots and enter your bet amount for the ticket.' },
      { step: '04', title: 'Add to Bet Slip & Place Bets', desc: 'Tap "Add Bet +" and place your bets. Check the Prize Structure tab on the game page for live match payouts.' },
    ],
    winningRules: [
      {
        rule: 'Straight Match',
        desc: 'Both Bet No. 1 and Bet No. 2 match the drawn winning numbers in exact order.',
        icon: <Trophy className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Reverse / Mix Match',
        desc: 'Both chosen numbers match the drawn winning numbers in reverse order.',
        icon: <Star className="size-5 text-[#d4a017]" />,
      },
      {
        rule: 'Single Number Match',
        desc: 'Where enabled by the draw’s prize structure, matching a single number also qualifies for a payout.',
        icon: <Target className="size-5 text-[#e0ac2c]" />,
      },
    ],
    tips: [
      'Both Bet No. 1 and Bet No. 2 must be between 01 and 36.',
      'Check the Prize Structure tab on the game page to see which match types (Straight, Reverse, Single) apply to that draw.',
      'Bet limits are checked across both selected numbers for each draw slot.',
      'You can select multiple draw slots at once to place the same pair across upcoming draws.',
    ],
    faq: [
      { q: 'What numbers can I pick in Pick 2 Double?', a: 'You select two numbers — Bet No. 1 and Bet No. 2 — each from 01 to 36.' },
      { q: 'How do Straight and Reverse matches differ?', a: 'Straight matches your numbers in exact drawn order (Bet No. 1 then Bet No. 2). Reverse/Mix matches both numbers in the opposite order.' },
      { q: 'Where can I see the exact payout for each match type?', a: 'Open any Pick 2 Double draw and tap the Prize Structure tab to view live payout multipliers configured for that draw.' },
    ],
  },

  'lachica-bigpot': {
    key: 'lachica-bigpot',
    name: 'Pick 3 & Pick 4',
    type: 'Pick 3 & Pick 4',
    tagline: 'Play Pick 3 and Pick 4 with Straight, Box, Megaball, and Monstaball bets',
    accentColor: '#e0ac2c',
    glowColor: 'rgba(224,172,44,0.25)',
    logoSrc: '/pick3_pick4_logo.png',
    numberRange: { from: 0, to: 9999, label: '000–999 (P3) / 0000–9999 (P4)' },
    howManyNumbers: '3 or 4',
    drawFrequency: 'Multiple draws daily',
    betOptions: [
      {
        name: 'Pick 3 Straight',
        description: 'Choose 3 digits (000–999). Win if all digits match the winning draw numbers in exact sequence order.',
        color: '#e0ac2c',
      },
      {
        name: 'Pick 3 Box',
        description: 'Choose 3 digits. Win if the digits match the draw numbers in any order (3-way or 6-way permutation).',
        color: '#e0ac2c',
      },
      {
        name: 'Pick 4 Straight',
        description: 'Choose 4 digits (0000–9999). Match all 4 digits in exact order for the top Straight prize.',
        color: '#e0ac2c',
      },
      {
        name: 'Pick 4 Box',
        description: 'Choose 4 digits. Win if your digits match the drawn numbers in any combination order (up to 24-way).',
        color: '#e0ac2c',
      },
      {
        name: 'Megaball',
        description: 'Side-bet add-on placed after Straight or Box. Cannot exceed your highest Straight or Box stake.',
        color: '#d4a017',
      },
      {
        name: 'Monstaball',
        description: 'Optional add-on placed after Megaball. Cannot exceed your Megaball stake (or Straight/Box stake).',
        color: '#c79844',
      },
    ],
    howToPlay: [
      { step: '01', title: 'Select Draw Times', desc: 'Choose one or more active upcoming draw slots. Your ticket will be entered into all chosen draws.' },
      { step: '02', title: 'Choose Game Mode', desc: 'Select Pick 3 (3-digit number from 000–999) or Pick 4 (4-digit number from 0000–9999).' },
      { step: '03', title: 'Enter Lucky Number', desc: 'Type your chosen 3-digit or 4-digit number into the Bet No. input.' },
      { step: '04', title: 'Set Stakes & Add-ons', desc: 'Enter Straight or Box stake first, then optionally add Megaball and Monstaball stakes.' },
      { step: '05', title: 'Add to Bet Slip & Place Bets', desc: 'Tap "Add Bet +" to queue tickets in your bet slip, then tap "Place Bets". Winnings credit automatically to your wallet.' },
    ],
    winningRules: [
      {
        rule: 'Pick 3 Straight Match',
        desc: 'All 3 digits match the winning draw numbers in exact order.',
        icon: <Trophy className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Pick 3 Box Match',
        desc: 'All 3 digits match in any order (3-way for two identical digits, or 6-way for unique digits).',
        icon: <Target className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Pick 4 Straight Match',
        desc: 'All 4 digits match the winning draw numbers in exact sequence for the top Straight prize.',
        icon: <Trophy className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Pick 4 Box Match',
        desc: 'All 4 digits match in any permutation order (4-way, 6-way, 12-way, or 24-way combinations).',
        icon: <Target className="size-5 text-[#e0ac2c]" />,
      },
      {
        rule: 'Megaball & Monstaball Wins',
        desc: 'Bonus balls drawn alongside winning results trigger extra payouts on qualifying tickets.',
        icon: <Zap className="size-5 text-[#d4a017]" />,
      },
    ],
    tips: [
      'Straight bets require an exact digit match and deliver the highest payout multipliers.',
      'Box bets cover permutations of your digits, giving you more ways to win (note: Box requires at least two different digits).',
      'Megaball cannot exceed your Straight or Box bet amount, and Monstaball cannot exceed your Megaball bet amount.',
      'You can combine multiple Pick 3 and Pick 4 bets across different draw times in one checkout.',
      'Check remaining bet limits per draw slot before confirming; limits automatically reset for each slot.',
    ],
    faq: [
      { q: 'Can I bet on both Pick 3 and Pick 4 in the same ticket or bet slip?', a: 'Yes! You can add multiple Pick 3 and Pick 4 bets across various draw times and submit them all together.' },
      { q: 'What is the difference between Straight and Box bets?', a: 'Straight requires your numbers to match the winning draw in exact order. Box wins if the drawn digits match your numbers in any permutation order.' },
      { q: 'How does Box work with repeated digits?', a: 'If all digits are identical (like 111 or 1111), Box is not available because there is only 1 permutation. Otherwise, Box covers 3-way/6-way combinations in Pick 3 and 4-way/6-way/12-way/24-way combinations in Pick 4.' },
      { q: 'How do Megaball and Monstaball work?', a: 'You must place a Straight or Box bet before adding Megaball (≤ max of Straight/Box), and a Megaball bet before adding Monstaball (≤ Megaball). If the corresponding ball is drawn, qualifying bets win extra payouts.' },
      { q: 'Are winnings credited to my wallet automatically?', a: 'Yes, as soon as draw results are verified, your winnings are instantly added to your Fortune wallet balance.' },
    ],
  },
}

INFO_MAP['pick-lottery'] = INFO_MAP['lachica-bigpot']

/* Helper: derive which info data to show from URL param or type string */
function resolveInfoKey(typeParam: string | null): string {
  if (!typeParam) return 'cashpot'
  const t = typeParam.toLowerCase().trim()
  if (
    t.includes('pick 3') ||
    t.includes('pick 4') ||
    t.includes('pick3') ||
    t.includes('pick4') ||
    t.includes('manual') ||
    t.includes('pick-lottery') ||
    t.includes('pick_lottery') ||
    t === 'pick-lottery' ||
    t === 'pick_lottery' ||
    t === 'pick-3' ||
    t === 'pick-4'
  ) return 'lachica-bigpot'
  if (t.includes('double')) return 'pick-2-double'
  if (
    t.includes('single') ||
    t.includes('lachica') ||
    t.includes('bigpot') ||
    t.includes('big pot') ||
    t.includes('pick-2-single') ||
    t === 'pick-2-single'
  ) return 'pick-2-single'
  if (t.includes('money') || t.includes('time')) return 'money-time'
  if (t.includes('cashpot')) return 'cashpot'
  if (INFO_MAP[t]) return t
  return 'cashpot'
}

/* ── Section heading with accent divider ─────────────────────── */
function SectionHeading({ icon, title, accent }: { icon: React.ReactNode; title: string; accent: string }) {
  return (
    <div className="flex items-center gap-3.5 mb-6 sm:mb-8">
      <div
        className="size-11 sm:size-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
        style={{ background: `${accent}18`, border: `1px solid ${accent}40` }}
      >
        {icon}
      </div>
      <div className="flex-1 flex items-center gap-3.5 min-w-0">
        <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider whitespace-nowrap">{title}</h2>
        <div className="flex-1 h-px min-w-0" style={{ background: `linear-gradient(to right, ${accent}60, transparent)` }} />
      </div>
    </div>
  )
}

/* ─── Main Component ─────────────────────────────────────────── */
export function LotteryInfoPage() {
  const [searchParams] = useSearchParams()
  const routerNavigate = useNavigate()
  const navigate = (path: string) => routerNavigate(path === 'home' ? '/' : `/${path}`)

  const typeParam = searchParams.get('type')
  const infoKey = resolveInfoKey(typeParam)
  const info = INFO_MAP[infoKey] ?? INFO_MAP['cashpot']

  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // Scroll to top when navigating to this page or changing type
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [typeParam])

  const stats = [
    {
      icon: <Hash className="size-4.5" style={{ color: info.accentColor }} />,
      label: 'Numbers per Bet',
      value: typeof info.howManyNumbers === 'string' ? info.howManyNumbers : (info.howManyNumbers === 1 ? '1' : String(info.howManyNumbers)),
    },
    {
      icon: <Target className="size-4.5" style={{ color: info.accentColor }} />,
      label: 'Number Range',
      value: info.numberRange.label,
    },
    {
      icon: <Clock className="size-4.5" style={{ color: info.accentColor }} />,
      label: 'Draw Frequency',
      value: info.drawFrequency,
    },
  ]

  const handlePlayNow = () => {
    const targetType = (infoKey === 'lachica-bigpot' || infoKey === 'pick-lottery') ? 'pick-lottery' : infoKey
    navigate(`lotteries-by-type?type=${encodeURIComponent(targetType)}`)
  }

  return (
    <div className="bg-background">

      {/* ══ HERO BANNER ══════════════════════════════════════════════ */}
      <div
        className="relative overflow-hidden border-b border-border/40"
        style={{ background: `linear-gradient(135deg, #080808 0%, #0e0e0e 60%, ${info.accentColor}10 100%)` }}
      >
        {/* Ambient glows */}
        <div
          className="absolute -top-20 -right-20 size-96 rounded-full blur-[100px] pointer-events-none opacity-25"
          style={{ background: info.accentColor }}
        />
        <div
          className="absolute -bottom-10 left-10 size-64 rounded-full blur-[80px] pointer-events-none opacity-10"
          style={{ background: info.accentColor }}
        />
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.3) 40px, rgba(255,255,255,0.3) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.3) 40px, rgba(255,255,255,0.3) 41px)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-10 sm:pb-12">
          {/* Back nav */}
          <button
            onClick={() => navigate('lotteries')}
            className="inline-flex items-center gap-2.5 text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-8 group"
          >
            <span
              className="size-8 rounded-lg border border-border/60 flex items-center justify-center group-hover:border-primary/50 transition-colors"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <ArrowLeft className="size-4" />
            </span>
            Back to Lotteries
          </button>

          {/* Hero content row */}
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 sm:gap-10">
            {/* Logo with gradient ring */}
            <div
              className="relative shrink-0 p-[2px] rounded-2xl"
              style={{ background: `linear-gradient(135deg, ${info.accentColor}, ${info.accentColor}20)` }}
            >
              <div
                className="size-28 sm:size-36 rounded-2xl flex items-center justify-center"
                style={{ background: `radial-gradient(circle at 35% 35%, ${info.accentColor}20, #111)` }}
              >
                <img
                  src={info.logoSrc}
                  alt={info.name}
                  className="w-24 h-24 sm:w-36 sm:h-36 -m-2 object-contain relative z-10"
                />
              </div>
            </div>

            {/* Title block */}
            <div className="text-center sm:text-left pb-1 flex-1">
              <span
                className="inline-block px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-3 border"
                style={{ color: info.accentColor, borderColor: `${info.accentColor}50`, background: `${info.accentColor}12` }}
              >
                {info.type}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight leading-none mb-3">
                {info.name}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">{info.tagline}</p>
            </div>

            {/* Play Now Button */}
            <div className="shrink-0 mb-1 mt-2 sm:mt-0">
              <button
                onClick={handlePlayNow}
                className="px-9 py-4 gold-gradient text-white font-black rounded-xl hover:opacity-90 transition-all text-sm tracking-wider uppercase shadow-[0_0_15px_rgba(224,172,44,0.15)] hover:shadow-[0_0_25px_rgba(224,172,44,0.3)] border border-primary/20"
              >
                Play Now
              </button>
            </div>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-5 sm:mt-8">
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border backdrop-blur-sm"
                style={{ background: `${info.accentColor}10`, borderColor: `${info.accentColor}30` }}
              >
                {s.icon}
                <span className="text-xs text-muted-foreground font-bold uppercase tracking-wide">{s.label}:</span>
                <span className="text-sm font-black text-foreground">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ PAGE CONTENT ═════════════════════════════════════════════ */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-14">

        {/* ── Bet Types ── */}
        <section>
          <SectionHeading
            icon={<TrendingUp className="size-5" style={{ color: info.accentColor }} />}
            title="Bet Types"
            accent={info.accentColor}
          />
          <div className={`grid gap-4 sm:gap-6 ${
            info.betOptions.length === 1
              ? 'grid-cols-1 max-w-sm'
              : info.betOptions.length === 2
              ? 'sm:grid-cols-2'
              : 'sm:grid-cols-3'
          }`}>
            {info.betOptions.map((opt, idx) => (
              <div
                key={opt.name}
                className="relative rounded-2xl p-5 sm:p-6 border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between"
                style={{
                  background: `linear-gradient(145deg, #0e0e0e, ${opt.color}07)`,
                  borderColor: `${opt.color}28`,
                  boxShadow: `0 0 0 0 ${opt.color}`,
                }}
              >
                {/* Corner glow */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 rounded-full blur-[35px] opacity-20 pointer-events-none"
                  style={{ background: opt.color }}
                />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-2 mb-3.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="size-9 rounded-lg flex items-center justify-center font-black text-sm shrink-0"
                        style={{ background: `${opt.color}20`, color: opt.color, border: `1px solid ${opt.color}45` }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <span className="font-extrabold text-lg text-white uppercase tracking-wide truncate">{opt.name}</span>
                    </div>
                  </div>
                  <div
                    className="w-10 h-0.5 rounded-full mb-3"
                    style={{ background: `linear-gradient(to right, ${opt.color}, transparent)` }}
                  />
                  <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal">{opt.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── How to Play — vertical timeline ── */}
        <section>
          <SectionHeading
            icon={<Info className="size-5" style={{ color: info.accentColor }} />}
            title="How to Play"
            accent={info.accentColor}
          />
          <div className="relative pl-2">
            {/* Connector line */}
            <div
              className="absolute left-[22px] top-10 w-px pointer-events-none"
              style={{
                height: `calc(100% - 76px)`,
                background: `linear-gradient(to bottom, ${info.accentColor}70, transparent)`,
              }}
            />
            <div className="space-y-4 sm:space-y-5">
              {info.howToPlay.map((step, i) => (
                <div key={step.step} className="flex items-start gap-4">
                  {/* Step bubble */}
                  <div
                    className="relative size-11 sm:size-12 rounded-full flex items-center justify-center font-black text-base shrink-0 z-10 ring-4 ring-[#0e0e0e]"
                    style={{
                      background: `linear-gradient(135deg, ${info.accentColor}, ${info.accentColor}90)`,
                      color: '#000',
                    }}
                  >
                    {step.step}
                  </div>
                  {/* Card */}
                  <div
                    className="flex-1 rounded-2xl p-5 sm:p-6 border"
                    style={{
                      background: '#0c0c0c',
                      borderColor: i === 0 ? `${info.accentColor}35` : 'rgba(255,255,255,0.06)',
                    }}
                  >
                    <h3 className="font-extrabold text-lg sm:text-xl text-white mb-1.5">{step.title}</h3>
                    <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Single-column stack for content to avoid empty space ── */}
        <div className="space-y-14 sm:space-y-16">

          {/* Winning Rules */}
          <section>
            <SectionHeading
              icon={<Trophy className="size-5" style={{ color: info.accentColor }} />}
              title="How Winning Works"
              accent={info.accentColor}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              {info.winningRules.map((rule) => (
                <div
                  key={rule.rule}
                  className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl border"
                  style={{ background: '#0c0c0c', borderColor: 'rgba(255,255,255,0.07)' }}
                >
                  <div
                    className="size-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${info.accentColor}12`, border: `1px solid ${info.accentColor}30` }}
                  >
                    {rule.icon}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg sm:text-xl text-white mb-1.5">{rule.rule}</h3>
                    <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal">{rule.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Bet Limits */}
            <section className="flex flex-col">
              <SectionHeading
                icon={<Shield className="size-5" style={{ color: info.accentColor }} />}
                title="Bet Limits"
                accent={info.accentColor}
              />
              <div
                className="rounded-2xl border divide-y divide-white/5 overflow-hidden flex-1"
                style={{ borderColor: 'rgba(255,255,255,0.07)', background: '#0c0c0c' }}
              >
                {[
                  {
                    icon: <TrendingUp className="size-4.5" style={{ color: info.accentColor }} />,
                    title: 'Dynamic Maximum',
                    desc: 'Each draw has a total bet limit per number. Live remaining limits are shown on the game page.',
                  },
                  {
                    icon: <Clock className="size-4.5" style={{ color: info.accentColor }} />,
                    title: 'Limits Reset Per Draw',
                    desc: 'A limit reached for one draw slot does not affect another draw slot for the same number.',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 p-4 sm:p-5"
                  >
                    <div
                      className="size-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: `${info.accentColor}15`, border: `1px solid ${info.accentColor}30` }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-base sm:text-lg font-extrabold text-white mb-1">{item.title}</p>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-normal">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pro Tips */}
            <section className="flex flex-col">
              <SectionHeading
                icon={<Star className="size-5" style={{ color: info.accentColor }} />}
                title="Pro Tips"
                accent={info.accentColor}
              />
              <div className="space-y-3 flex-1">
                {info.tips.map((tip, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 px-4.5 py-3.5 rounded-2xl border"
                    style={{ background: '#0c0c0c', borderColor: 'rgba(255,255,255,0.07)' }}
                  >
                    <span
                      className="size-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5"
                      style={{ background: `${info.accentColor}20`, color: info.accentColor }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-normal">{tip}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* ── FAQ — accordion ── */}
        <section className="pb-6">
          <SectionHeading
            icon={<HelpCircle className="size-5" style={{ color: info.accentColor }} />}
            title="Frequently Asked Questions"
            accent={info.accentColor}
          />
          <div
            className="rounded-2xl border divide-y divide-white/5 overflow-hidden"
            style={{ borderColor: 'rgba(255,255,255,0.08)', background: '#0c0c0c' }}
          >
            {info.faq.map((item, i) => (
              <div
                key={i}
                style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                className="border-b last:border-b-0"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-white/[0.015] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="shrink-0 text-xs font-black px-2.5 py-1 rounded"
                      style={{ color: info.accentColor, background: `${info.accentColor}18` }}
                    >
                      Q
                    </span>
                    <span className="text-base sm:text-lg font-bold text-white leading-snug">{item.q}</span>
                  </div>
                  <div className="shrink-0 text-muted-foreground/60">
                    {openFaq === i
                      ? <ChevronUp className="size-5" />
                      : <ChevronDown className="size-5" />
                    }
                  </div>
                </button>
                {openFaq === i && (
                  <div className="flex gap-3.5 px-5 sm:px-6 pb-5 pt-0">
                    <span
                      className="shrink-0 text-xs font-black px-2.5 py-1 rounded h-fit mt-0.5"
                      style={{ color: '#6b7280', background: 'rgba(255,255,255,0.05)' }}
                    >
                      A
                    </span>
                    <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-normal">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section className="pb-8">
          <div
            className="relative rounded-2xl p-8 sm:p-10 border overflow-hidden text-center"
            style={{
              background: 'linear-gradient(135deg, #0e0e0e 0%, #161616 100%)',
              borderColor: `${info.accentColor}35`,
              boxShadow: `0 0 30px ${info.accentColor}10`,
            }}
          >
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${info.accentColor}, transparent 70%)`,
              }}
            />
            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-2">
              Ready to Play {info.name}?
            </h3>
            <p className="text-base text-muted-foreground max-w-lg mx-auto mb-6 leading-relaxed">
              Pick your lucky numbers, select upcoming draw slots, and win cash prizes with instant wallet payouts.
            </p>
            <button
              onClick={handlePlayNow}
              className="px-10 py-4 gold-gradient text-white font-black rounded-xl hover:opacity-90 transition-all text-sm tracking-wider uppercase shadow-[0_0_20px_rgba(224,172,44,0.25)] hover:shadow-[0_0_35px_rgba(224,172,44,0.4)] border border-primary/20"
            >
              Play {info.name} Now
            </button>
          </div>
        </section>

      </div>
    </div>
  )
}
