/** Google Analytics 4 measurement ID (G-XXXXXXXX). Invalid values are ignored. */
const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/

export function getGoogleAnalyticsId(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()
  if (!raw || !GA_MEASUREMENT_ID_PATTERN.test(raw)) return undefined
  return raw
}
