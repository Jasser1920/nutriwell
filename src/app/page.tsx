
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Products } from '@/components/sections/Products'
import { WhyChoose } from '@/components/sections/WhyChoose'
import { Quality } from '@/components/sections/Quality'
import { About } from '@/components/sections/About'
import { Testimonials } from '@/components/sections/Testimonials'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-body">
      {/* 1. Navbar — Logo left, nav links right */}
      <Navbar />
      
      <main className="flex-1">
        {/* 2. Hero — Split layout: text + CTA left, hero visual right */}
        <Hero />
        
        {/* 3. Products — Card grid with filter tabs */}
        <Products />
        
        {/* 4. Why Choose NutriWell — 3-column layout */}
        <WhyChoose />
        
        {/* 5. Quality You Can Trust — 2x2 grid of certification cards */}
        <Quality />
        
        {/* 6. About NutriWell — Narrative layout with CTA */}
        <About />
        
        {/* 7. Real Results — Testimonial cards featuring AI generator */}
        <Testimonials />
        
        {/* 8. Get In Touch — Contact form and details */}
        <Contact />
      </main>
      
      {/* 9. Footer — Logo + Links */}
      <Footer />
    </div>
  )
}
