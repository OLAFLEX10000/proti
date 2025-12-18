import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Products } from "@/components/sections/products"
import { InstallmentPlans } from "@/components/sections/installment-plans"
import { PropertyPortfolio } from "@/components/sections/property-portfolio"
import { WhyInvest } from "@/components/sections/why-invest"
import { FAQ } from "@/components/sections/faq"
import { RealtorSection } from "@/components/sections/realtor-section"
import { LeadCapture } from "@/components/sections/lead-capture"
import { Footer } from "@/components/sections/footer"
import { Gallery, MediaItem } from "@/components/sections/gallery"

export default function Home() {
  
const mediaItems: MediaItem[] = [
  { type: "image", src: "/lekki-garden.png", title: "Land Acquisition Project" },
  { type: "video", src: "/videos/tricycle.mp4", title: "Tricycle Logistics" },
  { type: "image", src: "/ogun-waterfront.png", title: "Our Office" },
    { type: "image", src: "/kwara.png", title: "Our Office" },

]

  return (
    <main className="font-sans">
      <Header />
      <Hero />
      <About />
      <Gallery media={mediaItems} />
      <Products />
      <InstallmentPlans />
      <PropertyPortfolio />
      <WhyInvest />
      <FAQ />
      <RealtorSection />
      <LeadCapture />
      <Footer />
    </main>
  )
}
