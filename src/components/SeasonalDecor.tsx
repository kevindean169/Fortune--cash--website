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


function SantaHat({ className }: { className: string }) {
  return (
    <img
      src="/santa-hat-cap.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={className}
    />
  )
}

/** Soft, out-of-focus snowfall: round flakes with a gentle blur, no icons. */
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
            width: flake.size * 0.5,
            height: flake.size * 0.5,
            opacity: flake.opacity + 0.2,
            background: 'radial-gradient(circle, #ffffff 0%, rgba(255,255,255,0.85) 45%, rgba(255,255,255,0) 72%)',
            filter: flake.size > 15 ? 'blur(1.2px)' : flake.size > 11 ? 'blur(0.6px)' : 'none',
            ['--snow-duration' as string]: flake.duration,
            ['--snow-delay' as string]: flake.delay,
            ['--snow-drift' as string]: flake.drift,
          }}
        />
      ))}
    </div>
  )
}

export function SeasonalLogoAccent({ fit = false }: { fit?: boolean }) {
  if (!isChristmasActive()) return null

  return (
    <SantaHat className={`pointer-events-none absolute ${fit ? '-left-[21%] -top-[30%] w-[92%]' : '-left-2 -top-3 sm:-left-2.5 sm:-top-4 w-9 sm:w-11'} object-contain -scale-x-100 -rotate-[8deg] drop-shadow-[0_3px_5px_rgba(0,0,0,0.8)] z-10 select-none`} />
  )
}

const LIGHT_TILE_A = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%2230%22%20viewBox%3D%220%200%20240%2030%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g0%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffd25a%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%23ffd25a%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ffd25a%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22g1%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ff4b4b%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%23ff4b4b%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ff4b4b%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22g2%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235be07a%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%235be07a%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235be07a%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22g3%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236cc3ff%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%236cc3ff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236cc3ff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M0%201%20Q30%2015%2060%201%20Q90%2015%20120%201%20Q150%2015%20180%201%20Q210%2015%20240%201%22%20fill%3D%22none%22%20stroke%3D%22%231c1c1c%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2212%22%20r%3D%2211%22%20fill%3D%22url(%23g0)%22%2F%3E%3Cpath%20d%3D%22M27.8%208%20h4.4%20l1.3%206.5%20a3.5%203.5%200%200%201%20-7%200%20z%22%20fill%3D%22%23ffd25a%22%2F%3E%3Crect%20x%3D%2228%22%20y%3D%226%22%20width%3D%224%22%20height%3D%223%22%20fill%3D%22%23222%22%2F%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%2212%22%20r%3D%2211%22%20fill%3D%22url(%23g2)%22%2F%3E%3Cpath%20d%3D%22M147.8%208%20h4.4%20l1.3%206.5%20a3.5%203.5%200%200%201%20-7%200%20z%22%20fill%3D%22%235be07a%22%2F%3E%3Crect%20x%3D%22148%22%20y%3D%226%22%20width%3D%224%22%20height%3D%223%22%20fill%3D%22%23222%22%2F%3E%3C%2Fsvg%3E\")"
const LIGHT_TILE_B = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%2230%22%20viewBox%3D%220%200%20240%2030%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22g0%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ffd25a%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%23ffd25a%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ffd25a%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22g1%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ff4b4b%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%23ff4b4b%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ff4b4b%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22g2%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%235be07a%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%235be07a%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235be07a%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3CradialGradient%20id%3D%22g3%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236cc3ff%22%20stop-opacity%3D%22.95%22%2F%3E%3Cstop%20offset%3D%22.35%22%20stop-color%3D%22%236cc3ff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236cc3ff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Cpath%20d%3D%22M0%201%20Q30%2015%2060%201%20Q90%2015%20120%201%20Q150%2015%20180%201%20Q210%2015%20240%201%22%20fill%3D%22none%22%20stroke%3D%22%231c1c1c%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%2212%22%20r%3D%2211%22%20fill%3D%22url(%23g1)%22%2F%3E%3Cpath%20d%3D%22M87.8%208%20h4.4%20l1.3%206.5%20a3.5%203.5%200%200%201%20-7%200%20z%22%20fill%3D%22%23ff4b4b%22%2F%3E%3Crect%20x%3D%2288%22%20y%3D%226%22%20width%3D%224%22%20height%3D%223%22%20fill%3D%22%23222%22%2F%3E%3Ccircle%20cx%3D%22210%22%20cy%3D%2212%22%20r%3D%2211%22%20fill%3D%22url(%23g3)%22%2F%3E%3Cpath%20d%3D%22M207.8%208%20h4.4%20l1.3%206.5%20a3.5%203.5%200%200%201%20-7%200%20z%22%20fill%3D%22%236cc3ff%22%2F%3E%3Crect%20x%3D%22208%22%20y%3D%226%22%20width%3D%224%22%20height%3D%223%22%20fill%3D%22%23222%22%2F%3E%3C%2Fsvg%3E\")"

/** Strand of twinkling bulbs draped along the bottom edge of the header. Parent must be `relative`. */
export function SeasonalLights() {
  if (!isChristmasActive()) return null

  const layer = (img: string, delay: string) => (
    <div
      className="seasonal-light-layer absolute inset-0"
      style={{ backgroundImage: img, backgroundRepeat: 'repeat-x', backgroundSize: '240px 30px', animationDelay: delay }}
    />
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full z-10 h-[30px] select-none">
      {layer(LIGHT_TILE_A, '0s')}
      {layer(LIGHT_TILE_B, '-1.6s')}
    </div>
  )
}

/** One six-armed dendrite snow crystal: main arms with symmetric side branches and a faint translucent core. */
function SnowCrystal({ size }: { size: number }) {
  const arm = 'M0 0 L0 -18 M0 -7 L-5.2 -10 M0 -7 L5.2 -10 M0 -11.5 L-4 -14.2 M0 -11.5 L4 -14.2 M0 -15.2 L-2.6 -17 M0 -15.2 L2.6 -17'
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40" className="overflow-visible drop-shadow-[0_0_2px_rgba(210,235,255,0.75)]">
      <polygon points="0,-5 4.33,-2.5 4.33,2.5 0,5 -4.33,2.5 -4.33,-2.5" fill="#e6f4ff" fillOpacity="0.28" />
      <g stroke="#f4fbff" strokeWidth="1.5" strokeLinecap="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path key={deg} d={arm} transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="1.6" fill="#ffffff" />
    </svg>
  )
}

const CARD_FLAKES = [
  { left: '12%', size: 13, dur: '7s', delay: '-0.5s', drift: '6px', rot: '70deg' },
  { left: '29%', size: 9, dur: '8s', delay: '-3.2s', drift: '-5px', rot: '-50deg' },
  { left: '46%', size: 15, dur: '8.5s', delay: '-5.4s', drift: '7px', rot: '90deg' },
  { left: '61%', size: 10, dur: '7.2s', delay: '-1.8s', drift: '-6px', rot: '-80deg' },
  { left: '74%', size: 12, dur: '7.8s', delay: '-4.4s', drift: '5px', rot: '60deg' },
]

/** Snow hugging the top edge of a card (wrapping the left corner, small icicles hanging from it) with a santa cap on the right corner. */
export function SeasonalCardCap() {
  const uid = useId().replace(/:/g, '')
  if (!isChristmasActive()) return null

  const grad = `card-snow-grad-${uid}`
  const ice = `card-ice-${uid}`
  const fx = `card-snow-fx-${uid}`

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[4px] z-30 select-none">
      <svg viewBox="0 0 400 30" preserveAspectRatio="none" className="block h-[30px] w-full overflow-visible drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]">
        <defs>
          <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f4f8fd" />
            <stop offset="1" stopColor="#cddbec" />
          </linearGradient>
          <linearGradient id={ice} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0f7ff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#a9cdf0" stopOpacity="0.5" />
          </linearGradient>
          <filter id={fx} x="-3%" y="-20%" width="106%" height="150%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.014 0.05" numOctaves="3" seed="21" result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="11" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feGaussianBlur in="rough" stdDeviation="1.3" result="shape" />
            <feTurbulence type="fractalNoise" baseFrequency="0.021 0.042" numOctaves="4" seed="33" result="mounds" />
            <feDiffuseLighting in="mounds" lightingColor="#ffffff" surfaceScale="4.6" diffuseConstant="1.3" result="lit">
              <feDistantLight azimuth="235" elevation="62" />
            </feDiffuseLighting>
            <feComposite in="lit" in2="shape" operator="in" result="litShape" />
            <feBlend in="litShape" in2="shape" mode="multiply" result="base" />
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="24" result="sp" />
            <feColorMatrix in="sp" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  7 0 0 0 -4.9" result="spk" />
            <feComposite in="spk" in2="shape" operator="in" result="spkShape" />
            <feMerge><feMergeNode in="base" /><feMergeNode in="spkShape" /></feMerge>
          </filter>
        </defs>
        <g fill={`url(#${ice})`}>
          <path d="M-1.7 18.2 L2.1 18.2 L0.2 32.2 Z" />
          <path d="M4.5 7.7 L8.3 7.7 L6.4 16.7 Z" />
          <path d="M316.1 7.5 L319.9 7.5 L318.0 13.5 Z" />
          <path d="M334.1 7.9 L337.9 7.9 L336.0 16.9 Z" />
          <path d="M352.1 7.8 L355.9 7.8 L354.0 14.3 Z" />
        </g>
        <path
          filter={`url(#${fx})`}
          fill={`url(#${grad})`}
          d="M-2.4 17.5 L-2.4 16 A14.4 14.1 0 0 1 12 1.9 L16 1.8 L20 1.6 L24 1.4 L28 1.3 L32 1.2 L36 1.2 L40 1.3 L44 1.3 L48 1.4 L52 1.4 L56 1.4 L60 1.3 L64 1.3 L68 1.3 L72 1.4 L76 1.5 L80 1.7 L84 1.9 L88 1.9 L92 1.9 L96 1.7 L100 1.5 L104 1.2 L108 1.0 L112 0.9 L116 0.8 L120 0.8 L124 0.7 L128 0.6 L132 0.5 L136 0.4 L140 0.2 L144 0.1 L148 0.1 L152 0.2 L156 0.4 L160 0.6 L164 0.8 L168 0.9 L172 0.9 L176 0.9 L180 0.7 L184 0.6 L188 0.6 L192 0.5 L196 0.6 L200 0.6 L204 0.6 L208 0.6 L212 0.5 L216 0.4 L220 0.2 L224 0.2 L228 0.2 L232 0.4 L236 0.6 L240 0.9 L244 1.2 L248 1.4 L252 1.5 L256 1.5 L260 1.5 L264 1.5 L268 1.6 L272 1.6 L276 1.7 L280 1.8 L284 1.9 L288 1.8 L292 1.6 L296 1.4 L300 1.2 L304 1.1 L308 1.0 L312 1.1 L316 1.2 L320 1.3 L324 1.5 L328 1.6 L332 1.6 L336 1.5 L340 1.5 L344 1.4 L348 1.5 L352 1.5 L356 1.6 L360 1.6 L364 1.6 L368 1.5 L372 1.2 L376 1.0 L380 0.7 L384 0.4 L388 0.3 C394 -0.1 401 3.3 400 7.6 L384 8.7 L380 8.8 L376 8.9 L372 9.0 L368 9.0 L364 9.1 L360 9.1 L356 9.1 L352 9.0 L348 9.0 L344 9.0 L340 9.1 L336 9.1 L332 9.0 L328 9.0 L324 8.9 L320 8.8 L316 8.7 L312 8.5 L308 8.4 L304 8.2 L300 8.0 L296 7.8 L292 7.6 L288 7.5 L284 7.4 L280 7.4 L276 7.4 L272 7.5 L268 7.6 L264 7.6 L260 7.7 L256 7.8 L252 7.9 L248 7.9 L244 8.0 L240 8.1 L236 8.2 L232 8.3 L228 8.4 L224 8.6 L220 8.8 L216 9.0 L212 9.1 L208 9.2 L204 9.3 L200 9.4 L196 9.4 L192 9.4 L188 9.4 L184 9.3 L180 9.2 L176 9.1 L172 8.9 L168 8.8 L164 8.7 L160 8.6 L156 8.5 L152 8.4 L148 8.3 L144 8.2 L140 8.0 L136 7.9 L132 7.7 L128 7.6 L124 7.4 L120 7.3 L116 7.2 L112 7.2 L108 7.2 L104 7.3 L100 7.5 L96 7.6 L92 7.8 L88 8.0 L84 8.2 L80 8.3 L76 8.5 L72 8.6 L68 8.7 L64 8.8 L60 8.9 L56 9.0 L52 9.0 L48 9.1 L44 9.2 L40 9.3 L36 9.4 L32 9.4 L28 9.4 L24 9.4 L20 9.3 L16 9.2 L12 9.1 A9 6.9 0 0 0 3.4 16 L3.4 17.5 A2.9 2.9 0 0 1 -2.4 17.5 Z"
        />
      </svg>
      {CARD_FLAKES.map((fl, i) => (
        <span
          key={i}
          className="seasonal-card-flake absolute top-[12px]"
          style={{
            left: fl.left,
            ['--fl-dur' as string]: fl.dur,
            ['--fl-delay' as string]: fl.delay,
            ['--fl-drift' as string]: fl.drift,
            ['--fl-rot' as string]: fl.rot,
          }}
        >
          <SnowCrystal size={fl.size} />
        </span>
      ))}
      <div
        className="absolute right-[0.5%] top-[2px] h-[14px] w-[19%] mix-blend-multiply blur-[2.5px]"
        style={{ background: 'radial-gradient(ellipse at 55% 45%, rgba(88,64,84,0.75) 0%, rgba(120,98,120,0.5) 45%, rgba(160,175,200,0) 75%)' }}
      />
      <SantaHat className="absolute right-[-4.3%] top-0 w-[18.7%] min-w-[56px] -translate-y-[38%] object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.75)]" />
    </div>
  )
}

export function SeasonalSnowCap() {
  return null
}

/** Snow settled along the bottom of the screen: three layered drifts (distant, middle, near) with soft shading, speckled glints and gold ornaments half-buried in it. */
export function SeasonalGroundSnow({ noBottomNav = false }: { noBottomNav?: boolean }) {
  if (!isChristmasActive()) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 ${noBottomNav ? 'bottom-0' : 'bottom-[71px]'} md:bottom-[-10px] lg:bottom-[-13px] z-[41] block h-[34px] md:h-[32px] lg:h-[38px] overflow-hidden select-none`}
    >
      <svg viewBox="0 0 1920 160" preserveAspectRatio="xMidYMax slice" className="block w-full h-full">
        <defs>
          <linearGradient id="snow-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f1f6fc" />
            <stop offset="1" stopColor="#b3c6de" />
          </linearGradient>
          <linearGradient id="snow-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f4f8fd" />
            <stop offset="1" stopColor="#cddbec" />
          </linearGradient>
          <radialGradient id="orn-red" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#ffd6d6" />
            <stop offset="0.28" stopColor="#d11a2f" />
            <stop offset="1" stopColor="#5e0814" />
          </radialGradient>
          <radialGradient id="orn-gold" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset="0.3" stopColor="#d9a92f" />
            <stop offset="1" stopColor="#6d4d0e" />
          </radialGradient>
          <filter id="snow-fx-mid" x="0" y="-15%" width="100%" height="120%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.009 0.04" numOctaves="3" seed="11" result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="22" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feGaussianBlur in="rough" stdDeviation="2" result="shape" />
            <feTurbulence type="fractalNoise" baseFrequency="0.014 0.028" numOctaves="4" seed="18" result="mounds" />
            <feDiffuseLighting in="mounds" lightingColor="#ffffff" surfaceScale="4.5" diffuseConstant="1.28" result="lit">
              <feDistantLight azimuth="235" elevation="55" />
            </feDiffuseLighting>
            <feComposite in="lit" in2="shape" operator="in" result="litShape" />
            <feBlend in="litShape" in2="shape" mode="multiply" result="base" />
            <feBlend in="base" in2="base" mode="normal" />
          </filter>
          <filter id="snow-fx-near" x="0" y="-15%" width="100%" height="120%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.009 0.04" numOctaves="3" seed="21" result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="16" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feGaussianBlur in="rough" stdDeviation="2" result="shape" />
            <feTurbulence type="fractalNoise" baseFrequency="0.014 0.028" numOctaves="4" seed="28" result="mounds" />
            <feDiffuseLighting in="mounds" lightingColor="#ffffff" surfaceScale="4.6" diffuseConstant="1.28" result="lit">
              <feDistantLight azimuth="235" elevation="55" />
            </feDiffuseLighting>
            <feComposite in="lit" in2="shape" operator="in" result="litShape" />
            <feBlend in="litShape" in2="shape" mode="multiply" result="base" />
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="24" result="sp" />
            <feColorMatrix in="sp" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  7 0 0 0 -4.9" result="spk" />
            <feComposite in="spk" in2="shape" operator="in" result="spkShape" />
            <feMerge><feMergeNode in="base" /><feMergeNode in="spkShape" /></feMerge>
          </filter>
        </defs>
        <g transform="translate(0 24)">
        <g filter="url(#snow-fx-mid)">
          <path d="M0 160 V108 C170 92 300 104 470 98 C640 92 760 84 940 94 C1120 104 1240 112 1400 100 C1560 90 1700 88 1820 98 C1860 101 1895 104 1920 102 V160 Z" fill="url(#snow-mid)" />
        </g>
        <g>
          <g transform="translate(150 114)">
            <circle r="11" fill="url(#orn-red)" />
            <ellipse cx="-3.8" cy="-4.4" rx="2.4" ry="1.3" fill="#fff" opacity="0.85" transform="rotate(-35 -3.8 -4.4)" />
          </g>
          <g transform="translate(700 116)">
            <circle r="12" fill="url(#orn-red)" />
            <ellipse cx="-4.2" cy="-4.8" rx="2.6" ry="1.4" fill="#fff" opacity="0.85" transform="rotate(-35 -4.2 -4.8)" />
          </g>
          <g transform="translate(1290 114)">
            <circle r="11" fill="url(#orn-red)" />
            <ellipse cx="-3.8" cy="-4.4" rx="2.4" ry="1.3" fill="#fff" opacity="0.85" transform="rotate(-35 -3.8 -4.4)" />
          </g>
          <g transform="translate(1790 118)">
            <circle r="12" fill="url(#orn-red)" />
            <ellipse cx="-4.2" cy="-4.8" rx="2.6" ry="1.4" fill="#fff" opacity="0.85" transform="rotate(-35 -4.2 -4.8)" />
          </g>
          <g transform="translate(330 118)">
            <circle r="12" fill="url(#orn-gold)" />
            <ellipse cx="-4.2" cy="-4.8" rx="2.6" ry="1.4" fill="#fff" opacity="0.85" transform="rotate(-35 -4.2 -4.8)" />
          </g>
          <g transform="translate(1020 112)">
            <circle r="10" fill="url(#orn-gold)" />
            <ellipse cx="-3.5" cy="-4.0" rx="2.2" ry="1.2" fill="#fff" opacity="0.85" transform="rotate(-35 -3.5 -4.0)" />
          </g>
          <g transform="translate(1560 116)">
            <circle r="13" fill="url(#orn-gold)" />
            <ellipse cx="-4.5" cy="-5.2" rx="2.9" ry="1.6" fill="#fff" opacity="0.85" transform="rotate(-35 -4.5 -5.2)" />
          </g>
        </g>
        <g filter="url(#snow-fx-near)">
          <path d="M0 160 V128 C150 118 280 128 440 124 C600 120 720 112 880 120 C1040 128 1180 136 1340 126 C1500 118 1660 116 1800 124 C1860 127 1895 129 1920 127 V160 Z" fill="url(#snow-near)" />
        </g>
        <g>
          <circle className="seasonal-sparkle" cx="110" cy="128" r="1.2" fill="#fff" style={{ animationDelay: '0s' }} />
          <circle className="seasonal-sparkle" cx="290" cy="134" r="1.7" fill="#fff" style={{ animationDelay: '-0.45s' }} />
          <circle className="seasonal-sparkle" cx="470" cy="124" r="2.2" fill="#fff" style={{ animationDelay: '-0.9s' }} />
          <circle className="seasonal-sparkle" cx="650" cy="132" r="1.2" fill="#fff" style={{ animationDelay: '-1.35s' }} />
          <circle className="seasonal-sparkle" cx="830" cy="122" r="1.7" fill="#fff" style={{ animationDelay: '-1.8s' }} />
          <circle className="seasonal-sparkle" cx="1010" cy="130" r="2.2" fill="#fff" style={{ animationDelay: '-2.25s' }} />
          <circle className="seasonal-sparkle" cx="1180" cy="136" r="1.2" fill="#fff" style={{ animationDelay: '-2.7s' }} />
          <circle className="seasonal-sparkle" cx="1350" cy="126" r="1.7" fill="#fff" style={{ animationDelay: '-3.15s' }} />
          <circle className="seasonal-sparkle" cx="1520" cy="122" r="2.2" fill="#fff" style={{ animationDelay: '-3.6s' }} />
          <circle className="seasonal-sparkle" cx="1690" cy="132" r="1.2" fill="#fff" style={{ animationDelay: '-4.05s' }} />
          <circle className="seasonal-sparkle" cx="1840" cy="126" r="1.7" fill="#fff" style={{ animationDelay: '-4.5s' }} />
          <circle className="seasonal-sparkle" cx="560" cy="118" r="2.2" fill="#fff" style={{ animationDelay: '-4.95s' }} />
          <circle className="seasonal-sparkle" cx="1260" cy="116" r="1.2" fill="#fff" style={{ animationDelay: '-5.4s' }} />
        </g>
              </g>
      </svg>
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

/** Snow resting on top of a button (rounded ends, small icicles). Parent must be `relative`. */
export function SeasonalButtonSnow() {
  const uid = useId().replace(/:/g, '')
  if (!isChristmasActive()) return null

  const grad = `btn-snow-grad-${uid}`
  const ice = `btn-ice-${uid}`
  const fx = `btn-snow-fx-${uid}`

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 20"
      preserveAspectRatio="none"
      className="seasonal-size-free pointer-events-none absolute inset-x-[-1px] -top-[8px] z-10 h-[16px] w-[calc(100%+2px)] overflow-visible select-none drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.55)]"
    >
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f4f8fd" />
          <stop offset="1" stopColor="#cddbec" />
        </linearGradient>
        <linearGradient id={ice} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0f7ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#a9cdf0" stopOpacity="0.5" />
        </linearGradient>
        <filter id={fx} x="-3%" y="-20%" width="106%" height="150%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.1" numOctaves="2" seed="14" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="4" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feGaussianBlur in="rough" stdDeviation="0.8" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.09" numOctaves="3" seed="31" result="mounds" />
          <feDiffuseLighting in="mounds" lightingColor="#ffffff" surfaceScale="2.4" diffuseConstant="1.34" result="lit">
            <feDistantLight azimuth="235" elevation="60" />
          </feDiffuseLighting>
          <feComposite in="lit" in2="shape" operator="in" result="litShape" />
          <feBlend in="litShape" in2="shape" mode="multiply" />
        </filter>
      </defs>
      <g fill={`url(#${ice})`}>

      </g>
      <path
        filter={`url(#${fx})`}
        fill={`url(#${grad})`}
        d="M-0.4 15 L-0.4 13 A9.4 4.8 0 0 1 9 8.2 L11 8.2 L13 8.1 L15 8.1 L17 8.0 L19 7.9 L21 7.8 L23 7.7 L25 7.6 L27 7.5 L29 7.5 L31 7.4 L33 7.5 L35 7.5 L37 7.5 L39 7.6 L41 7.6 L43 7.6 L45 7.6 L47 7.6 L49 7.5 L51 7.4 L53 7.3 L55 7.2 L57 7.1 L59 6.9 L61 6.8 L63 6.7 L65 6.6 L67 6.6 L69 6.6 L71 6.7 L73 6.7 L75 6.8 L77 7.0 L79 7.1 L81 7.2 L83 7.3 L85 7.4 L87 7.4 L89 7.5 L91 7.5 L93 7.4 L95 7.4 L97 7.4 L99 7.3 L101 7.3 L103 7.3 L105 7.3 L107 7.4 L109 7.5 L111 7.5 L113 7.4 L115 7.3 L117 7.3 L119 7.3 L121 7.3 L123 7.4 L125 7.4 L127 7.4 L129 7.5 L131 7.5 L133 7.4 L135 7.4 L137 7.3 L139 7.2 L141 7.1 L143 7.0 L145 6.8 L147 6.7 L149 6.7 L151 6.6 L153 6.6 L155 6.6 L157 6.7 L159 6.8 L161 6.9 L163 7.1 L165 7.2 L167 7.3 L169 7.4 L171 7.5 L173 7.6 L175 7.6 L177 7.6 L179 7.6 L181 7.6 L183 7.5 L185 7.5 L187 7.5 L189 7.4 L191 7.5 L193 7.5 L195 7.6 L197 7.7 L199 7.8 L201 7.9 L203 8.0 L205 8.1 L207 8.1 L209 8.2 L211 8.2 A9.4 4.8 0 0 1 220.4 13 L220.4 15 A2.4 2.4 0 0 1 215.6 15 L215.6 13 A4.6 -0.3 0 0 0 211 13.3 L209 13.3 L207 13.3 L205 13.3 L203 13.2 L201 13.1 L199 12.9 L197 12.7 L195 12.6 L193 12.8 L191 13.0 L189 13.2 L187 13.4 L185 13.5 L183 13.6 L181 13.6 L179 13.6 L177 13.5 L175 13.4 L173 13.3 L171 13.1 L169 12.9 L167 12.7 L165 12.9 L163 13.1 L161 13.2 L159 13.4 L157 13.5 L155 13.5 L153 13.5 L151 13.5 L149 13.4 L147 13.3 L145 13.1 L143 13.0 L141 12.7 L139 12.5 L137 12.7 L135 12.8 L133 13.0 L131 13.1 L129 13.2 L127 13.2 L125 13.2 L123 13.2 L121 13.1 L119 13.0 L117 12.8 L115 12.6 L113 12.4 L111 12.2 L109 12.2 L107 12.4 L105 12.6 L103 12.8 L101 13.0 L99 13.1 L97 13.2 L95 13.2 L93 13.2 L91 13.2 L89 13.1 L87 13.0 L85 12.8 L83 12.7 L81 12.5 L79 12.7 L77 13.0 L75 13.1 L73 13.3 L71 13.4 L69 13.5 L67 13.5 L65 13.5 L63 13.5 L61 13.4 L59 13.2 L57 13.1 L55 12.9 L53 12.7 L51 12.9 L49 13.1 L47 13.3 L45 13.4 L43 13.5 L41 13.6 L39 13.6 L37 13.6 L35 13.5 L33 13.4 L31 13.2 L29 13.0 L27 12.8 L25 12.6 L23 12.7 L21 12.9 L19 13.1 L17 13.2 L15 13.3 L13 13.3 L11 13.3 L9 13.3 A4.6 -0.3 0 0 0 4.4 13 L4.4 15 A2.4 2.4 0 0 1 -0.4 15 Z"
      />
    </svg>
  )
}

const SCENE_FLAKES = [
  { left: '8%', size: 3, dur: '4.6s', delay: '-0.4s' },
  { left: '22%', size: 2.4, dur: '5.4s', delay: '-2.1s' },
  { left: '38%', size: 3.4, dur: '4.9s', delay: '-3.3s' },
  { left: '52%', size: 2.6, dur: '5.8s', delay: '-1.2s' },
  { left: '66%', size: 3.2, dur: '4.4s', delay: '-2.8s' },
  { left: '80%', size: 2.4, dur: '5.2s', delay: '-0.9s' },
  { left: '92%', size: 3, dur: '4.8s', delay: '-3.9s' },
]

/** Santa and his reindeer cart (cut out of the supplied picture) half sunk in the snow drift: the bottom half hides behind the snow pile, the reindeer's breath steams and snow keeps falling. */
export function SeasonalSantaBuried({ noBottomNav = false }: { noBottomNav?: boolean }) {
  const uid = useId().replace(/:/g, '')
  if (!isChristmasActive()) return null

  const soft = `sb-soft-${uid}`
  const mist = `sb-mist-${uid}`
  const drift = `sb-drift-${uid}`
  const driftFx = `sb-drift-fx-${uid}`

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed ${noBottomNav ? 'bottom-[-17px] max-md:[@media(max-height:700px)]:hidden' : 'bottom-[54px]'} md:bottom-[-43px] lg:bottom-[-39px] right-[3%] md:right-[6%] z-[40] block origin-bottom-right scale-[0.4] md:scale-[0.88] h-[250px] w-[259px] select-none`}
    >
      {SCENE_FLAKES.map((fl, i) => (
        <span
          key={i}
          className="seasonal-scene-flake absolute top-[10px] rounded-full bg-white"
          style={{ left: fl.left, width: fl.size, height: fl.size, ['--sf-dur' as string]: fl.dur, ['--sf-delay' as string]: fl.delay }}
        />
      ))}
      <img
        src="/santa-scene.png"
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.65)]"
      />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <filter id={soft} x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="0.7" /></filter>
          <radialGradient id={mist}>
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="seasonal-scene-breath" cx="7" cy="50" r="3.2" fill={`url(#${mist})`} />
        <circle className="seasonal-scene-breath b2" cx="7" cy="50" r="2.6" fill={`url(#${mist})`} />
        <g fill="#fff6c8">
          <circle className="seasonal-sparkle" cx="77" cy="31" r="1" style={{ animationDelay: '0s' }} />
          <circle className="seasonal-sparkle" cx="86" cy="36" r="0.9" style={{ animationDelay: '-1.4s' }} />
          <circle className="seasonal-sparkle" cx="80" cy="39" r="0.8" style={{ animationDelay: '-2.3s' }} />
        </g>
      </svg>
      {/* snow drifted up around the cart and the reindeer's legs, so they sit in the snow rather than behind it */}
      <svg viewBox="0 0 299 120" preserveAspectRatio="none" className="absolute bottom-[-24px] left-[-30px] h-[120px] w-[299px] overflow-visible">
        <defs>
          <linearGradient id={drift} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#f1f6fc" />
            <stop offset="1" stopColor="#cfdcee" />
          </linearGradient>
          <filter id={driftFx} x="-2%" y="-20%" width="104%" height="130%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="7" result="warp" />
            <feDisplacementMap in="SourceGraphic" in2="warp" scale="10" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feGaussianBlur in="rough" stdDeviation="1.4" result="shape" />
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.04" numOctaves="4" seed="15" result="mounds" />
            <feDiffuseLighting in="mounds" lightingColor="#ffffff" surfaceScale="4.6" diffuseConstant="1.3" result="lit">
              <feDistantLight azimuth="235" elevation="62" />
            </feDiffuseLighting>
            <feComposite in="lit" in2="shape" operator="in" result="litShape" />
            <feBlend in="litShape" in2="shape" mode="multiply" result="base" />
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="24" result="sp" />
            <feColorMatrix in="sp" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  7 0 0 0 -4.9" result="spk" />
            <feComposite in="spk" in2="shape" operator="in" result="spkShape" />
            <feMerge><feMergeNode in="base" /><feMergeNode in="spkShape" /></feMerge>
          </filter>
        </defs>
        <path filter={`url(#${driftFx})`} fill={`url(#${drift})`} d="M0 120 L0 68.1 L5 66.3 L10 62.8 L15 58.0 L20 53.9 L25 51.5 L30 50.3 L35 48.6 L40 45.8 L45 43.0 L50 41.2 L55 40.3 L60 38.5 L65 34.7 L70 29.8 L75 25.5 L80 22.8 L85 21.1 L90 18.8 L95 16.2 L100 14.5 L105 14.9 L110 16.7 L115 18.6 L120 18.8 L125 17.9 L130 17.6 L135 18.3 L140 19.0 L145 18.6 L150 17.4 L155 17.3 L160 19.1 L165 22.0 L170 24.0 L175 24.4 L180 24.1 L185 24.4 L190 25.2 L195 25.9 L200 25.1 L205 23.5 L210 23.0 L215 24.4 L220 26.9 L225 28.8 L230 29.9 L235 31.3 L240 33.9 L245 37.3 L250 39.6 L255 40.1 L260 39.8 L265 40.6 L270 43.0 L275 46.1 L280 48.6 L285 50.7 L290 53.9 L295 58.9 L299 120 Z" />
      </svg>
    </div>
  )
}
