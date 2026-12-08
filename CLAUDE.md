# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server (default port 5173)
- `npm run build` — `tsc -b && vite build` (output in `dist/`)
- `npm run typecheck` — `tsc --noEmit`. Use `npx tsc --noEmit -p tsconfig.app.json` to check the app sources (the root tsconfig only references the app/node configs). `noUnusedLocals` is on, so unused imports/vars fail the build.
- `npm run preview` — serve the production build

There is no lint script and no test runner configured.

## Stack

Vite 7 + React 19 + TypeScript, Tailwind CSS v4 (via `@tailwindcss/vite`), shadcn/ui-style components in `src/components/ui` (config in `components.json`), react-router-dom v7. Import alias: `@/` → `src/`.

## Architecture

- **Routing**: `src/App.tsx` builds one `createBrowserRouter` with `RootLayout` as the shell (ticker, navigation, footer, mobile bottom nav) and spreads in `publicRoutes` and `protectedRoutes` from `src/routes/`. Account pages (`/dashboard`, `/wallet`, `/tickets`, …) sit under `ProtectedRoute` → `AccountLayout`.
- **Providers** (`src/main.tsx`): `ThemeProvider` (default dark) → `AuthProvider` (`src/context/AuthContext.tsx`: user, access token, wallet balance, login/register/logout) → `TabManagementProvider` inside `App`.
- **Backends**: three separate APIs, all wired through `src/lib/`.
  - Auth/wallet/tickets API: `VITE_AUTH_API_URL` + `VITE_AUTH_API_KEY`, used by `src/lib/fortuneApi.ts` (typed response shapes live there).
  - "Admin 1" (lottery/game data) and "Admin 2" (manual pick / Pick 3&4): resolved by `getAdmin1BaseUrl()` / `getAdmin2BaseUrl()` in `src/lib/apiConfig.ts`. On localhost they use `VITE_API_URL` / `VITE_MANUAL_PICK_API_URL` (falling back to local Laragon paths); on any other host a non-localhost env value wins, otherwise the staging/production domain is chosen by whether the hostname starts with `staging`.
  - Pages that need API data (e.g. `/lotteries`) show "Failed to fetch" when these backends are unreachable, so UI work on game cards usually needs a mock harness or reachable APIs.
- **Game pages**: each game type has its own page (`CashpotPage`, `MoneyTimePage`, `Pick2*Page`, `PickGamePage`, `PickLotteryPage`, …); shared purchase/limit logic is in `src/lib/lotteryPurchase.ts`, `betLimits.ts`, `currency.ts`. `GameCard` (`src/components/GameCard.tsx`) is the lottery card with countdown and the Bet Now button; `mapTypeToPath` there decides which game page a card opens.

## Seasonal (Christmas) theme

All festive decoration is isolated so it can be switched off in one place:

- `src/config/seasonalTheme.ts`: `CHRISTMAS_ENABLED` (`true`/`false`) is the single switch. Every decor component returns `null` when it is `false`.
- `src/components/SeasonalDecor.tsx`: all decor components (`SeasonalSnowfall`, `SeasonalLights` header strand, `SeasonalLogoAccent` cap, `SeasonalCardCap` snow band + cap + falling crystals, `SeasonalButtonSnow`, `SeasonalGroundSnow` bottom pile, hero/footer badges). Snow textures are SVG filters (turbulence + diffuse lighting), not images.
- `src/styles/seasonal.css`: keyframes (snowfall, light twinkle, card flakes, sparkle) with `prefers-reduced-motion` overrides.
- Mount points: `RootLayout` (snowfall, ground snow), `Navigation` (lights, logo cap), `GameCard` (card cap, button snow), `HomePage`/`Footer` (badges). Image assets: `public/santa-hat-cap.png`.

## Gotchas

- Many source files use CRLF line endings. Multi-line string matching in scripted edits can silently fail; prefer the Edit tool or normalize line endings first.
- `.env` holds API URLs and keys; don't print or commit its values.

## Deployment

GitHub Actions (`.github/workflows/`) deploy over SSH: pushes to `main` → production, pushes to `staging` → staging. Both run `npm ci && npm run build` on the server and copy `dist/` to `/var/www/fortune-new-client`.
