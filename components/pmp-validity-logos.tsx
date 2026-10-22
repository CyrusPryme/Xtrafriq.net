import Image from "next/image"
import { founder } from "@/lib/credentials"
import { cn } from "@/lib/utils"

type Size = "sm" | "md" | "lg"

const sizes: Record<Size, { badge: number; pmp: number; pmi: number }> = {
  sm: { badge: 44, pmp: 44, pmi: 40 },
  md: { badge: 64, pmp: 64, pmi: 56 },
  lg: { badge: 88, pmp: 88, pmi: 80 },
}

export function PmpValidityLogos({
  size = "md",
  className,
  showLabel = false,
}: {
  size?: Size
  className?: string
  showLabel?: boolean
}) {
  const dim = sizes[size]

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <a
        href={founder.pmpVerifyUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Verify ${founder.pmpTitle} on Credly`}
        className="shrink-0 rounded-full bg-white p-0.5"
      >
        <Image
          src={founder.pmpDigitalBadge}
          alt={`${founder.pmpTitle} digital badge — ${founder.nameWithCredential}`}
          width={dim.badge}
          height={dim.badge}
          className="object-contain"
        />
      </a>
      <a
        href={founder.pmpVerifyUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Verify ${founder.pmpTitle} on Credly`}
        className="shrink-0"
      >
        <Image
          src={founder.pmpImage}
          alt={`${founder.pmpTitle} — ${founder.nameWithCredential}`}
          width={dim.pmp}
          height={dim.pmp}
          className="object-contain"
        />
      </a>
      <a
        href={founder.pmiUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={founder.pmpIssuer}
        className="shrink-0 rounded-md bg-white p-1"
      >
        <Image
          src={founder.pmiLogo}
          alt={`${founder.pmpIssuer} registered mark`}
          width={dim.pmi}
          height={dim.pmi}
          className="object-contain"
        />
      </a>
      {showLabel ? (
        <p className="text-xs sm:text-sm text-muted-foreground leading-snug max-w-[12rem]">
          {founder.pmpTitle}
          <span className="block text-[11px] text-muted-foreground/80">Issued by {founder.pmpIssuer}</span>
        </p>
      ) : null}
    </div>
  )
}
