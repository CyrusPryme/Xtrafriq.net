"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef } from "react"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

type GoogleAnalyticsRouteTrackerProps = {
  gaId: string
}

function RoutePageViews({ gaId }: GoogleAnalyticsRouteTrackerProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirstLoad = useRef(true)

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }

    const pagePath = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`
    window.gtag?.("event", "page_view", {
      send_to: gaId,
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [gaId, pathname, searchParams])

  return null
}

export function GoogleAnalyticsRouteTracker({ gaId }: GoogleAnalyticsRouteTrackerProps) {
  return (
    <Suspense fallback={null}>
      <RoutePageViews gaId={gaId} />
    </Suspense>
  )
}
