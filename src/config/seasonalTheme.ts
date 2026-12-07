/**
 * Temporary Seasonal / Festival Theme Config
 *
 * Set ACTIVE_FESTIVAL to `null` to turn off all seasonal decorations
 * cleanly across the entire site in one place.
 */
export type SeasonalFestival = 'christmas' | null

export const ACTIVE_FESTIVAL: SeasonalFestival = 'christmas'

export function isChristmasActive(): boolean {
  return ACTIVE_FESTIVAL === 'christmas'
}
