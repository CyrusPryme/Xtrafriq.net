import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { About } from "@/components/about"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbJsonLd } from "@/lib/json-ld"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "About",
  description:
    "Xtrafriq Tech Consult is an Accra Product Management & Technology Consulting Company led by Cyrus Addo-Mensah, PMP. Product strategy, delivery, and engineering for African organisations and global teams.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        id="ld-breadcrumb-about"
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <Header />
      <main className="pt-16">
        <About />
      </main>
      <Footer />
    </div>
  )
}
