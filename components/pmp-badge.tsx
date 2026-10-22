"use client"

import Image from "next/image"
import Script from "next/script"
import { founder } from "@/lib/credentials"

type PmpBadgeProps = {
  className?: string
}

export function PmpBadge({ className }: PmpBadgeProps) {
  return (
    <div className={className}>
      <div
        data-iframe-width="150"
        data-iframe-height="270"
        data-share-badge-id={founder.pmpBadgeId}
        data-share-badge-host="https://www.credly.com"
      />
      <Script src="https://cdn.credly.com/assets/utilities/embed.js" strategy="lazyOnload" />
      <a
        href={founder.pmpVerifyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
      >
        Verify {founder.nameWithCredential} — {founder.pmpTitle} on Credly
      </a>
    </div>
  )
}

export function PmpCredentialMark({
  className,
  size = 64,
}: {
  className?: string
  size?: number
}) {
  return (
    <a
      href={founder.pmpVerifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={`Verify ${founder.pmpTitle} on Credly`}
    >
      <Image
        src={founder.pmpDigitalBadge}
        alt={`${founder.pmpTitle} badge — ${founder.nameWithCredential}`}
        width={size}
        height={size}
        className="object-contain"
      />
    </a>
  )
}
