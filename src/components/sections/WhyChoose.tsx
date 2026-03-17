
"use client"

import React from 'react'
import { ShieldCheck, Zap, HeartPulse } from 'lucide-react'

{/* WHY CHOOSE NUTRIWELL SECTION */}
export function WhyChoose() {
  const features = [
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: "Science-Backed",
      description: "Every formula is developed by nutrition experts and supported by clinical research for maximum efficacy."
    },
    {
      icon: <Zap className="h-10 w-10 text-primary" />,
      title: "Bioavailable",
      description: "We use superior ingredient forms that your body can actually absorb and utilize effectively."
    },
    {
      icon: <HeartPulse className="h-10 w-10 text-primary" />,
      title: "Clean Sourcing",
      description: "No fillers, no artificial dyes, and zero compromise on the purity of our raw materials."
    }
  ]

  return (
    <section id="why-us" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl font-bold">Why Choose NutriWell?</h2>
        </div>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="mb-4 rounded-full bg-white p-6 shadow-sm ring-1 ring-border">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
