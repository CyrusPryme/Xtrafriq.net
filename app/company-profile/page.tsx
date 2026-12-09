import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CompanyProfileDownloads } from "@/components/company-profile-downloads"
import { JsonLd } from "@/components/json-ld"
import { PmpBadge } from "@/components/pmp-badge"
import { PmpValidityLogos } from "@/components/pmp-validity-logos"
import { founder } from "@/lib/credentials"
import { breadcrumbJsonLd, companyProfileJsonLd } from "@/lib/json-ld"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Company Profiles",
  description:
    "Download Xtrafriq Tech Consult's corporate profile, capability statement, and one-pager for tenders, proposals, and partnerships. PMP-led Product Management & Technology Consulting from Accra.",
  path: "/company-profile",
})

export default function CompanyProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        id="ld-breadcrumb-company-profile"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Company profile", path: "/company-profile" },
        ])}
      />
      <JsonLd id="ld-company-profile" data={companyProfileJsonLd()} />
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-4">
            Institutional documents
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Company profile
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-2">
            Xtrafriq Tech Consult is a Product Management & Technology Consulting Company.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We design, build and deliver digital products and technology systems that help organisations
            operate, grow and scale. Use these documents for tenders, proposals, and partnership conversations.
          </p>
          <div className="mb-10 p-6 rounded-2xl border border-border bg-card/60">
            <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center">
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-1">{founder.nameWithCredential}</h2>
                <p className="text-sm text-muted-foreground mb-3">{founder.role}</p>
                <PmpValidityLogos size="sm" className="mb-3" />
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Delivery is led by a {founder.pmpTitle}.{" "}
                  <a
                    href={founder.pmpVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline"
                  >
                    Verify on Credly
                  </a>
                </p>
              </div>
              <PmpBadge className="justify-self-center sm:justify-self-end" />
            </div>
          </div>
          <CompanyProfileDownloads compact heading="Downloadable profiles" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
