
"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

{/* ABOUT NUTRIWELL SECTION */}
export function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

  return (
    <section id="about" className="py-24 bg-muted/20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 w-full relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
              <Image 
                src={aboutImage?.imageUrl || ''} 
                alt={aboutImage?.description || 'Our story'} 
                fill 
                className="object-cover"
                data-ai-hint={aboutImage?.imageHint}
              />
            </div>
            {/* Design element */}
            <div className="absolute -bottom-6 -left-6 h-32 w-32 bg-primary/20 rounded-full blur-3xl -z-10" />
          </div>
          
          <div className="flex-1 space-y-8">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              Our Story
            </div>
            <h2 className="font-headline text-3xl font-bold leading-tight md:text-4xl">
              Nourishing Human Potential Through Science
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              NutriWell was born from a simple observation: the health industry was filled with empty promises. We set out to create a company that leads with transparency, efficacy, and clinical evidence.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we serve thousands of individuals who refuse to settle for "fine." Whether you're an elite athlete or a busy professional, our mission is to provide the fuel your body needs to thrive.
            </p>
            <Button size="lg" variant="default" className="bg-accent hover:bg-accent/90">
              Read Our Full Story
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
