/**
 * Temporary Christmas decoration switch.
 *
 *   true  -> all Christmas decorations are shown across the site
 *   false -> everything is back to normal (no decoration is rendered)
 */
export const CHRISTMAS_ENABLED = true

export function isChristmasActive(): boolean {
  return CHRISTMAS_ENABLED
}
