
"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export function ProductShowcase() {
  const products = [
    { name: "Vitality Max", price: "$49.00", desc: "Daily energy booster" },
    { name: "Pure Greens", price: "$35.00", desc: "Organic supplement" },
    { name: "Sleep Well", price: "$42.00", desc: "Night recovery aid" },
    { name: "Focus Plus", price: "$55.00", desc: "Mental clarity blend" },
  ]

  return (
    <section id="product" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-16 uppercase">Our Products</h2>
        
        <div className="flex overflow-x-auto pb-8 gap-8 no-scrollbar scroll-smooth">
          {products.map((p, i) => (
            <Card key={i} className="min-w-[280px] md:min-w-[320px] p-6 rounded-2xl border-none shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
              <div className="w-full h-60 placeholder-block mb-6 group-hover:bg-[#C1F8DB] transition-colors">
                [ Product Image ]
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-2">{p.name}</h3>
              <p className="text-sm text-[#6B7280] mb-4">{p.desc}</p>
              <div className="flex items-center justify-between mt-6">
                <span className="text-xl font-extrabold text-brand-green">{p.price}</span>
                <button className="rounded-full px-6 py-2 bg-brand-green text-white font-bold text-sm hover:bg-brand-green/90 transition-all">
                  Shop Now
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
