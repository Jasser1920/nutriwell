
"use client"

import React from 'react'
import { Check } from 'lucide-react'

export function ProductDetail() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
          {/* Image */}
          <div className="flex-1 relative">
            <div className="w-full aspect-square md:aspect-[4/5] placeholder-block shadow-2xl">
              [ Product Detail Image ]
            </div>
            {/* Decorative Leaf */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 text-brand-green/20 hidden md:block">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21,11C21,16.52 16.52,21 11,21C5.48,21 1,16.52 1,11C1,5.48 5.48,1 11,1C11,1 12,1 12,1C12,1 12,2 12,2C12,7.52 16.52,12 22,12C22,12 22,11 22,11C22,11 21,11 21,11Z" /></svg>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark inline-block relative">
                Premium Vita-Boost
                <svg className="absolute -bottom-4 left-0 w-full h-3 text-brand-green" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </h2>
            </div>
            
            <div className="inline-block px-4 py-1.5 bg-brand-green/10 text-brand-green text-xs font-bold rounded-full uppercase tracking-wider">
              High-strength, 5000IU
            </div>

            <p className="text-lg text-[#4B5563] leading-relaxed">
              Our most advanced formula yet, designed specifically for those who demand more from their daily wellness routine. Packed with essential micronutrients and botanical boosters.
            </p>

            <div className="space-y-3">
              {['Non-GMO Project Verified', 'Certified Gluten-Free', 'Third-party Lab Tested'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-green flex items-center justify-center text-white">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="font-semibold text-brand-dark">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-end gap-4">
              <span className="text-4xl font-extrabold text-brand-green">$59.00</span>
              <span className="text-xl text-[#9CA3AF] line-through mb-1">$75.00</span>
            </div>

            <button className="pill-button bg-brand-green text-white w-full md:w-auto mt-4">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
