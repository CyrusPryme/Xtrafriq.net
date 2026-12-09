import { allPosts, type BlogPost } from "@/lib/blog-posts"
import { COMPANY_PROFILE_DOCS } from "@/lib/company-profile"
import { SERVICES, type ServiceCatalogItem } from "@/lib/services"
import { founder } from "@/lib/credentials"
import {
  absoluteUrl,
  defaultDescription,
  defaultOgImage,
  logoImage,
  positioningPhrase,
  site,
  siteName,
  siteUrl,
  toIsoDate,
} from "@/lib/site"

export function founderId(): string {
  return `${siteUrl}/#founder`
}

function socialProfiles(): string[] {
  return [
    process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN,
    process.env.NEXT_PUBLIC_SOCIAL_TWITTER,
    process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK,
    process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
    process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE,
  ].filter((v): v is string => Boolean(v))
}

export function organizationId(): string {
  return `${siteUrl}/#organization`
}

export function websiteId(): string {
  return `${siteUrl}/#website`
}

export function organizationJsonLd() {
  const sameAs = socialProfiles()
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId(),
    name: siteName,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(logoImage.path),
      width: logoImage.width,
      height: logoImage.height,
    },
    image: absoluteUrl(defaultOgImage.path),
    description: defaultDescription,
    slogan: positioningPhrase,
    email: site.contactEmail,
    telephone: site.contactPhone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Accra",
      addressCountry: "GH",
    },
    areaServed: ["Ghana", "Worldwide"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.contactEmail,
      telephone: site.contactPhone,
      areaServed: "GH",
      availableLanguage: ["English"],
    },
    founder: { "@id": founderId() },
    employee: { "@id": founderId() },
    knowsAbout: [
      "Product management",
      "Technology consulting",
      "Project management",
      ...SERVICES.map((service) => service.title),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteName} consulting services`,
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: absoluteUrl(service.href),
        },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  }
}

export function founderJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": founderId(),
    name: founder.name,
    honorificSuffix: founder.credential,
    jobTitle: founder.role,
    worksFor: { "@id": organizationId() },
    affiliation: { "@id": organizationId() },
    url: absoluteUrl("/about"),
    sameAs: [founder.pmpVerifyUrl],
    knowsAbout: ["Product management", "Project management", "Technology consulting"],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: founder.pmpTitle,
      credentialCategory: "Professional Certification",
      recognizedBy: {
        "@type": "Organization",
        name: founder.pmpIssuer,
        url: founder.pmiUrl,
      },
      url: founder.pmpVerifyUrl,
    },
  }
}

export function companyProfileJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteName} company profiles`,
    description:
      "Corporate profile, capability statement, and one-page introduction for Xtrafriq Tech Consult.",
    url: absoluteUrl("/company-profile"),
    isPartOf: { "@id": websiteId() },
    about: { "@id": organizationId() },
    inLanguage: "en",
    hasPart: COMPANY_PROFILE_DOCS.map((doc) => ({
      "@type": "DigitalDocument",
      name: doc.title,
      encodingFormat: "application/pdf",
      url: absoluteUrl(doc.pdf),
    })),
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    name: siteName,
    url: siteUrl,
    description: defaultDescription,
    inLanguage: "en",
    publisher: { "@id": organizationId() },
  }
}

export function serviceJsonLd(service: ServiceCatalogItem) {
  const url = absoluteUrl(service.href)
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url,
    provider: { "@id": organizationId(), name: siteName, url: siteUrl },
    areaServed: ["Ghana", "Worldwide"],
    serviceType: service.title,
  }
}

export function servicesCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteName} services`,
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(service.href),
      name: service.title,
    })),
  }
}

export function blogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteName} Blog`,
    description:
      "Writing on product management, project delivery, and building digital products and technology systems.",
    url: absoluteUrl("/blog"),
    inLanguage: "en",
    publisher: { "@id": organizationId() },
    blogPost: allPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: toIsoDate(post.publishedAt),
    })),
  }
}

export function blogPostingJsonLd(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`)
  const imageUrl = absoluteUrl(post.image)
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl],
    datePublished: toIsoDate(post.publishedAt),
    dateModified: toIsoDate(post.updatedAt ?? post.publishedAt),
    author: {
      "@type": "Person",
      "@id": founderId(),
      name: post.author,
      honorificSuffix: founder.credential,
    },
    publisher: {
      "@type": "Organization",
      "@id": organizationId(),
      name: siteName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(logoImage.path),
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: "en",
    articleSection: post.category,
    keywords: (post.tags ?? [post.category]).join(", "),
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
