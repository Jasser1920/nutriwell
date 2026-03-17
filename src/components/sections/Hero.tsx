
"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

{/* HERO SECTION */}
export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-video-placeholder');

  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Elevate Your <span className="text-primary">Vitality</span> Naturally
            </h1>
            <p className="mx-auto lg:mx-0 max-w-xl text-lg text-muted-foreground">
              Science-backed supplements designed to optimize your health, clarity, and daily performance. Trust NutriWell for your journey to peak wellness.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button size="lg" className="h-12 px-8 bg-accent hover:bg-accent/90 group">
                Explore Catalog
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8">
                Learn Our Science
              </Button>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-2xl lg:max-w-none">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-muted transition-all duration-1000 transform hover:scale-[1.02]">
              <Image 
                src={heroImage?.imageUrl || ''} 
                alt={heroImage?.description || 'Wellness video'} 
                fill
                className="object-cover"
                data-ai-hint={heroImage?.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Simulated Zara-style visual reveal effect could go here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
