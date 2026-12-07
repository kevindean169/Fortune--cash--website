import { useId } from 'react'
import { isChristmasActive } from '@/config/seasonalTheme'
import '@/styles/seasonal.css'

const SNOWFLAKES = [
  { left: '3%', size: 14, opacity: 0.55, duration: '13s', delay: '-2s', drift: '22px', gold: false, mobile: true },
  { left: '9%', size: 10, opacity: 0.4, duration: '17s', delay: '-9s', drift: '-18px', gold: true, mobile: false },
  { left: '15%', size: 17, opacity: 0.6, duration: '12s', delay: '-5s', drift: '26px', gold: false, mobile: true },
  { left: '22%', size: 11, opacity: 0.42, duration: '18s', delay: '-12s', drift: '-20px', gold: false, mobile: false },
  { left: '29%', size: 15, opacity: 0.52, duration: '14s', delay: '-4s', drift: '18px', gold: true, mobile: true },
  { left: '36%', size: 11, opacity: 0.38, duration: '19s', delay: '-15s', drift: '-16px', gold: false, mobile: false },
  { left: '43%', size: 16, opacity: 0.58, duration: '13s', delay: '-7s', drift: '22px', gold: false, mobile: true },
  { left: '50%', size: 10, opacity: 0.4, duration: '16s', delay: '-1s', drift: '-18px', gold: true, mobile: false },
  { left: '57%', size: 18, opacity: 0.62, duration: '12.5s', delay: '-11s', drift: '20px', gold: false, mobile: true },
  { left: '64%', size: 12, opacity: 0.42, duration: '18s', delay: '-6s', drift: '-22px', gold: false, mobile: false },
  { left: '71%', size: 15, opacity: 0.54, duration: '14.5s', delay: '-13s', drift: '16px', gold: true, mobile: true },
  { left: '78%', size: 11, opacity: 0.4, duration: '17s', delay: '-3s', drift: '-18px', gold: false, mobile: false },
  { left: '84%', size: 16, opacity: 0.58, duration: '13.5s', delay: '-8s', drift: '20px', gold: false, mobile: true },
  { left: '90%', size: 12, opacity: 0.45, duration: '16.5s', delay: '-14s', drift: '-16px', gold: true, mobile: false },
  { left: '95%', size: 14, opacity: 0.52, duration: '14s', delay: '-10s', drift: '14px', gold: false, mobile: true },
]

function SnowflakeSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="3.34" y1="7" x2="20.66" y2="17" />
      <line x1="20.66" y1="7" x2="3.34" y2="17" />
      <polyline points="9.5 4.5 12 7 14.5 4.5" />
      <polyline points="9.5 19.5 12 17 14.5 19.5" />
      <polyline points="4.5 10.5 7.5 9.5 6.5 6.5" />
      <polyline points="17.5 17.5 16.5 14.5 19.5 13.5" />
      <polyline points="17.5 6.5 16.5 9.5 19.5 10.5" />
      <polyline points="6.5 17.5 7.5 14.5 4.5 13.5" />
    </svg>
  )
}

function SantaHat3DImg({ className, src = '/santa-hat-3d.png' }: { className: string; src?: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={className}
    />
  )
}

export function SeasonalSnowfall() {
  if (!isChristmasActive()) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`seasonal-snowflake ${flake.mobile ? '' : 'hidden md:block'}`}
          style={{
            left: flake.left,
            opacity: flake.opacity,
            filter: flake.gold
              ? 'drop-shadow(0 0 4px rgba(224,172,44,0.45))'
              : 'drop-shadow(0 0 4px rgba(255,255,255,0.45))',
            ['--snow-duration' as string]: flake.duration,
            ['--snow-delay' as string]: flake.delay,
            ['--snow-drift' as string]: flake.drift,
          }}
        >
          <SnowflakeSvg
            size={flake.size}
            color={flake.gold ? '#f3c969' : '#e2f1ff'}
          />
        </span>
      ))}
    </div>
  )
}

export function SeasonalLogoAccent() {
  if (!isChristmasActive()) return null

  return (
    <SantaHat3DImg
      src="/santa-hat-3d-wear.png"
      className="pointer-events-none absolute -left-2.5 -top-2 sm:-left-3 sm:-top-2.5 w-8 h-6 sm:w-9 sm:h-[30px] object-contain -rotate-[23deg] drop-shadow-[0_3px_6px_rgba(0,0,0,0.85)] z-10 select-none"
    />
  )
}

function CardSnowCapSvg() {
  const uid = useId().replace(/:/g, '')
  const snowGradId = `card-snow-${uid}`
  const snowHiId = `card-snow-hi-${uid}`

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 24"
      preserveAspectRatio="none"
      className="w-full h-5 drop-shadow-[0_3px_4px_rgba(0,0,0,0.65)]"
    >
      <defs>
        <linearGradient id={snowGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f1f5f9" />
          <stop offset="85%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={snowHiId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Main 3D snowdrift resting on top of the card */}
      <path
        d="M5 11 C8 3, 20 1.5, 36 2.5 C52 3.5, 68 5, 92 4.5 C120 4, 148 2, 178 3.5 C208 5, 236 2.5, 268 3.5 C298 4.5, 330 2, 358 3 C378 3.6, 392 4, 395 11 C395 13.5, 389 14.5, 384 12.5 C377 10, 368 15.5, 358 11.5 C347 7.5, 336 14, 322 10.5 C308 7, 294 12.5, 278 10 C262 7.5, 246 15, 230 10.5 C214 6.5, 198 13, 182 10 C166 7, 150 12.5, 134 9.5 C118 6.5, 102 15.5, 86 10.5 C70 6.5, 54 13, 38 10.5 C25 8.5, 14 14.5, 6.5 13 C5 12.6, 4.5 11.8, 5 11 Z"
        fill={`url(#${snowGradId})`}
      />

      {/* Crisp top ridge highlight */}
      <path
        d="M9 7.5 C24 3, 54 4.5, 92 5 C135 5.5, 170 3.2, 210 4.5 C255 5.8, 310 3, 358 4.2 C376 4.6, 387 5.5, 392 8"
        fill="none"
        stroke={`url(#${snowHiId})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SeasonalCardCap() {
  if (!isChristmasActive()) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-1.5 z-30 select-none"
    >
      <CardSnowCapSvg />
      <SantaHat3DImg
        src="/santa-hat-3d-wear.png"
        className="absolute -left-[24px] -top-[25px] sm:-left-[27px] sm:-top-[28px] w-20 h-16 sm:w-24 sm:h-[78px] object-contain -rotate-[23deg] drop-shadow-[0_6px_12px_rgba(0,0,0,0.9)]"
      />
    </div>
  )
}

export function SeasonalSnowCap() {
  if (!isChristmasActive()) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-1.5 z-30 select-none"
    >
      <CardSnowCapSvg />
    </div>
  )
}

export function SeasonalHeroBadge() {
  if (!isChristmasActive()) return null

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#e0ac2c]/35 bg-gradient-to-r from-red-950/60 via-black/70 to-emerald-950/60 px-3 py-1 mb-3 shadow-[0_0_16px_rgba(224,172,44,0.18)] backdrop-blur-sm w-fit">
      <span aria-hidden="true" className="text-xs text-[#fde047]">❄</span>
      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#fce293]">
        Happy Holidays • Festive Draws
      </span>
    </div>
  )
}

export function SeasonalFooterBadge() {
  if (!isChristmasActive()) return null

  return (
    <div className="flex items-center gap-1.5 rounded-md border border-primary/35 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
      <span aria-hidden="true">❄</span>
      <span>Season&apos;s Greetings</span>
    </div>
  )
}
