
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Features } from '@/components/sections/Features'
import { ProductShowcase } from '@/components/sections/ProductShowcase'
import { ProductDetail } from '@/components/sections/ProductDetail'
import { Ingredients } from '@/components/sections/Ingredients'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <ProductShowcase />
        <ProductDetail />
        <Ingredients />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
