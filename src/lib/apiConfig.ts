/**
 * Dynamic API Base URL resolver that automatically works for:
 * 1. Local environment (localhost):
 *    - Admin 1: VITE_API_URL or http://localhost/Admin-Panel-development
 *    - Admin 2: VITE_MANUAL_PICK_API_URL or http://localhost/manual-pick
 *
 * 2. Server environment:
 *    - Uses non-localhost VITE_API_URL / VITE_MANUAL_PICK_API_URL from .env if set,
 *      otherwise falls back to staging or production Admin 1 / Admin 2 domains by host.
 */

function isLocalEnvUrl(url?: string): boolean {
  return !url || /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url.trim())
}

function getServerAdminUrl(envUrl: string | undefined, stagingUrl: string, prodUrl: string): string {
  if (envUrl && !isLocalEnvUrl(envUrl)) {
    return envUrl.replace(/\/$/, '')
  }

  const host = window.location.hostname.toLowerCase()
  return host.startsWith('staging') ? stagingUrl : prodUrl
}

export function getAdmin1BaseUrl(): string {
  // If running in browser on the server (not localhost)
  if (typeof window !== 'undefined' && !['localhost', '127.0.0.1'].includes(window.location.hostname.toLowerCase())) {
    return getServerAdminUrl(
      import.meta.env.VITE_API_URL,
      'https://staging.fortunescash.com',
      'https://fortunescash.com'
    )
  }

  // Local environment: use env variable or local laragon path
  return (import.meta.env.VITE_API_URL || 'http://localhost/Admin-Panel-development').replace(/\/$/, '')
}

export function getAdmin2BaseUrl(): string {
  // If running in browser on the server (not localhost)
  if (typeof window !== 'undefined' && !['localhost', '127.0.0.1'].includes(window.location.hostname.toLowerCase())) {
    return getServerAdminUrl(
      import.meta.env.VITE_MANUAL_PICK_API_URL,
      'https://staging.pick3.fortunescash.com',
      'https://pick3.fortunescash.com'
    )
  }

  // Local environment: use env variable or local laragon path
  return (import.meta.env.VITE_MANUAL_PICK_API_URL || 'http://localhost/manual-pick').replace(/\/$/, '')
}
