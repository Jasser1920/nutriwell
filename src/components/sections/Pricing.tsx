
"use client"

import React from 'react'
import { Check } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function Pricing() {
  const plans = [
    { name: "Monthly Starter", price: "$29", features: ["1 Monthly Jar", "Free Health Guide", "Community Access", "Standard Shipping"] },
    { name: "Ultimate Pro", price: "$79", features: ["3 Monthly Jars", "Personal Consultant", "Early Access", "Free Express Shipping"], popular: true },
    { name: "Family Pack", price: "$149", features: ["6 Monthly Jars", "Bulk Discount", "Priority Support", "Global Shipping"] },
  ]

  return (
    <section id="pricing" className="py-32 bg-[#F9FAFB]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-16 text-center uppercase">Choose Your Plan</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((p, i) => (
            <Card key={i} className={cn(
              "p-10 rounded-2xl border-none shadow-sm flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-xl",
              p.popular ? "bg-white ring-2 ring-brand-blue scale-105 z-10" : "bg-white"
            )}>
              {p.popular && (
                <div className="absolute top-0 right-0 bg-brand-blue text-white text-[10px] font-bold py-2 px-8 uppercase rotate-45 translate-x-[30px] translate-y-[10px]">
                  Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold text-brand-dark mb-4">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-extrabold text-brand-dark">{p.price}</span>
                <span className="text-[#6B7280]">/mo</span>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {p.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-brand-green shrink-0" />
                    <span className="text-sm text-[#4B5563]">{f}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "pill-button w-full",
                p.popular ? "bg-brand-blue text-white" : "bg-brand-green text-white"
              )}>
                Get Started
              </button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
