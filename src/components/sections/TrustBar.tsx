
"use client"

import React from 'react'

export function TrustBar() {
  const partners = ['Walmart', 'Square', 'Paysafe', 'Mollie', 'Affirm']

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-[1px] w-12 bg-[#F59E0B]" />
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#9CA3AF] uppercase">
            Perfect Brand Is Featured On
          </span>
          <div className="h-[1px] w-12 bg-[#F59E0B]" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {partners.map((partner) => (
            <span key={partner} className="text-lg md:text-2xl font-bold text-[#6B7280] opacity-80 hover:opacity-100 transition-opacity cursor-default">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
