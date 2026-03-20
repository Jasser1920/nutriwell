
"use client"

import React from 'react'
import { TornDivider } from './TornDivider'
import { Leaf, FlaskConical, Dumbbell, Flame } from 'lucide-react'

export function Features() {
  const features = [
    { icon: <Leaf className="w-8 h-8" />, title: "Multi Fruits Flavour", desc: "Experience a burst of natural sweetness in every dose." },
    { icon: <FlaskConical className="w-8 h-8" />, title: "Flower Formula", desc: "Crafted with pure botanical extracts for holistic healing." },
    { icon: <Dumbbell className="w-8 h-8" />, title: "Fishbone Diagram", desc: "Optimized bio-availability for maximum body performance." },
    { icon: <Flame className="w-8 h-8" />, title: "100% Fat Blasting", desc: "Targeted support for your metabolic wellness goals." },
  ]

  return (
    <section id="features" className="relative bg-brand-green py-32 overflow-hidden">
      <TornDivider position="top" />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {features.map((f, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                  {f.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white uppercase">{f.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed max-w-[240px]">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Large Visual */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border-[20px] md:border-[40px] border-white/10 placeholder-block text-white bg-transparent">
              [ Ingredient Image ]
            </div>
          </div>
        </div>
      </div>

      <TornDivider position="bottom" />
    </section>
  )
}
