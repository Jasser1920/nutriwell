
"use client"

import React from 'react'
import { Star } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function Testimonials() {
  const testimonials = [
    { name: "Sarah Miller", role: "Athlete", quote: "Nutriwell has completely changed my pre-workout routine. The energy is clean and sustained." },
    { name: "Michael Ross", role: "Engineer", quote: "Focus Pro is exactly what I needed for long coding sessions. No crash, just pure mental clarity." },
    { name: "Emma Wilson", role: "Yoga Instructor", quote: "The natural ingredients make me feel confident about what I'm putting into my body every day." },
  ]

  return (
    <section id="news" className="py-32 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-16 uppercase">What Our Customers Say</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="p-8 rounded-2xl border-none shadow-sm bg-gray-50 flex flex-col items-center">
              <div className="flex gap-1 mb-6 text-[#F59E0B]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-[#4B5563] italic mb-8 leading-relaxed">"{t.quote}"</p>
              <div className="mt-auto flex flex-col items-center">
                <div className="w-12 h-12 rounded-full placeholder-block mb-3 border-2 border-white">
                  [ ]
                </div>
                <h4 className="font-bold text-brand-dark">{t.name}</h4>
                <span className="text-xs text-[#9CA3AF] uppercase tracking-widest font-bold">{t.role}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
