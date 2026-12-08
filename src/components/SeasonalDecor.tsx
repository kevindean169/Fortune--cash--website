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

export function SeasonalLogoAccent() {
  if (!isChristmasActive()) return null

  return (
    <SantaHat className="pointer-events-none absolute -left-2 -top-3 sm:-left-2.5 sm:-top-4 w-9 sm:w-11 object-contain -scale-x-100 -rotate-[8deg] drop-shadow-[0_3px_5px_rgba(0,0,0,0.8)] z-10 select-none" />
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
          <path d="M0.5 15.0 L4.5 15.0 L2.5 25.0 Z" />
          <path d="M9.5 10.6 L12.5 10.6 L11.0 15.6 Z" />
        </g>
        <path
          filter={`url(#${fx})`}
          fill={`url(#${grad})`}
          d="M0.0 15.8 C-1 9.5 0 5.5 6 3.3 L8.0 2.0 L12.0 2.0 L16.0 1.8 L20.0 1.5 L24.0 1.2 L28.0 0.9 L32.0 0.8 L36.0 0.8 L40.0 0.9 L44.0 1.0 L48.0 1.1 L52.0 1.1 L56.0 1.1 L60.0 1.0 L64.0 0.9 L68.0 0.9 L72.0 1.1 L76.0 1.4 L80.0 1.7 L84.0 1.9 L88.0 2.0 L92.0 1.9 L96.0 1.7 L100.0 1.3 L104.0 0.8 L108.0 0.5 L112.0 0.2 L116.0 0.0 L120.0 -0.0 L124.0 -0.1 L128.0 -0.3 L132.0 -0.5 L136.0 -0.8 L140.0 -1.0 L144.0 -1.2 L148.0 -1.2 L152.0 -1.1 L156.0 -0.8 L160.0 -0.4 L164.0 -0.1 L168.0 0.1 L172.0 0.2 L176.0 0.1 L180.0 -0.1 L184.0 -0.3 L188.0 -0.4 L192.0 -0.5 L196.0 -0.4 L200.0 -0.3 L204.0 -0.3 L208.0 -0.4 L212.0 -0.5 L216.0 -0.7 L220.0 -0.9 L224.0 -1.0 L228.0 -1.0 L232.0 -0.7 L236.0 -0.3 L240.0 0.2 L244.0 0.7 L248.0 1.0 L252.0 1.3 L256.0 1.3 L260.0 1.3 L264.0 1.4 L268.0 1.4 L272.0 1.6 L276.0 1.7 L280.0 1.9 L284.0 1.9 L288.0 1.8 L292.0 1.6 L296.0 1.2 L300.0 0.9 L304.0 0.6 L308.0 0.5 L312.0 0.6 L316.0 0.8 L320.0 1.0 L324.0 1.3 L328.0 1.4 L332.0 1.4 L336.0 1.4 L340.0 1.3 L344.0 1.2 L348.0 1.2 L352.0 1.3 L356.0 1.5 L360.0 1.5 L364.0 1.5 L368.0 1.2 L372.0 0.8 L376.0 0.3 L380.0 -0.2 L384.0 -0.6 L388.0 -0.9 L392.0 -1.0 L396.0 -0.9 C396 -1.4 401 2.2 400 7.7 L396.0 9.0 L392.0 9.3 L388.0 9.5 L384.0 9.7 L380.0 9.9 L376.0 10.0 L372.0 10.2 L368.0 10.2 L364.0 10.3 L360.0 10.3 L356.0 10.2 L352.0 10.1 L348.0 10.1 L344.0 10.2 L340.0 10.2 L336.0 10.3 L332.0 10.3 L328.0 10.2 L324.0 10.1 L320.0 9.9 L316.0 9.7 L312.0 9.5 L308.0 9.2 L304.0 8.9 L300.0 8.6 L296.0 8.3 L292.0 7.9 L288.0 7.7 L284.0 7.7 L280.0 7.7 L276.0 7.7 L272.0 7.8 L268.0 7.9 L264.0 8.0 L260.0 8.2 L256.0 8.3 L252.0 8.4 L248.0 8.5 L244.0 8.6 L240.0 8.7 L236.0 8.8 L232.0 8.9 L228.0 9.1 L224.0 9.5 L220.0 9.8 L216.0 10.1 L212.0 10.3 L208.0 10.6 L204.0 10.7 L200.0 10.8 L196.0 10.9 L192.0 10.9 L188.0 10.8 L184.0 10.7 L180.0 10.5 L176.0 10.2 L172.0 10.0 L168.0 9.8 L164.0 9.7 L160.0 9.6 L156.0 9.4 L152.0 9.3 L148.0 9.1 L144.0 8.9 L140.0 8.7 L136.0 8.4 L132.0 8.2 L128.0 7.9 L124.0 7.7 L120.0 7.5 L116.0 7.3 L112.0 7.2 L108.0 7.3 L104.0 7.5 L100.0 7.8 L96.0 8.0 L92.0 8.3 L88.0 8.6 L84.0 8.9 L80.0 9.1 L76.0 9.4 L72.0 9.6 L68.0 9.8 L64.0 9.9 L60.0 10.0 L56.0 10.1 L52.0 10.1 L48.0 10.3 L44.0 10.5 L40.0 10.7 L36.0 10.8 L32.0 10.9 L28.0 10.9 L24.0 10.8 L20.0 10.7 L16.0 10.6 L12.0 11.5 L8.0 13.7 L4.0 15.7 C-0.5 18.8 -1 17.3 0 15.8 Z"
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
export function SeasonalGroundSnow() {
  if (!isChristmasActive()) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-[62px] md:bottom-0 z-[41] block h-[34px] md:h-[32px] lg:h-[38px] overflow-hidden select-none"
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
        <path d="M34 11 L38 11 L36.2 17 Z" />
        <path d="M118 11 L122.5 11 L120.4 19 Z" />
        <path d="M176 11 L179.6 11 L178 16.5 Z" />
      </g>
      <path
        filter={`url(#${fx})`}
        fill={`url(#${grad})`}
        d="M0.5 20.5 C-0.6 14 1.6 8 8 5.2 C20 4 30 6 44 5.6 C70 4.8 96 6.4 124 5.4 C150 4.6 176 6 202 5.2 C213 5 219.6 8.5 219.6 15 C219.6 19 218.6 21.6 216.2 21.6 C213.8 21.6 213.4 18 212.4 14.6 C209 12.6 207 14.4 203 12.6 C196 10.4 190 13.6 183 12 C174 10 168 13.4 160 12 C150 10.2 144 13.2 136 11.8 C126 10 118 13.4 108 12 C98 10.4 90 13.2 80 11.8 C70 10.2 62 13.2 52 11.8 C42 10.4 34 13.2 24 12 C16 11 12 13.4 9.4 14.6 C8.2 17.5 7.8 21.8 4.8 21.8 C2 21.8 0.6 21.4 0.5 20.5 Z"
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
export function SeasonalSantaBuried() {
  const uid = useId().replace(/:/g, '')
  if (!isChristmasActive()) return null

  const soft = `sb-soft-${uid}`
  const mist = `sb-mist-${uid}`
  const drift = `sb-drift-${uid}`
  const driftFx = `sb-drift-fx-${uid}`

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-[45px] md:bottom-[-33px] lg:bottom-[-26px] right-[3%] md:right-[6%] z-[40] block origin-bottom-right scale-[0.53] md:scale-[0.88] h-[250px] w-[259px] select-none"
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
