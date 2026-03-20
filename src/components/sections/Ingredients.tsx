
"use client"

import React from 'react'
import { TornDivider } from './TornDivider'
import { Zap, Heart, Shield, RefreshCcw } from 'lucide-react'

export function Ingredients() {
  const ingredients = [
    { icon: <Zap />, name: "Ginseng Extract", desc: "Natural root for sustained mental energy" },
    { icon: <Heart />, name: "CoQ10", desc: "Essential for healthy cellular function" },
    { icon: <Shield />, name: "Ashwagandha", desc: "Adaptogen for stress management" },
    { icon: <RefreshCcw />, name: "Magnesium", desc: "Superior form for muscle relaxation" },
  ]

  return (
    <section id="ingredient" className="relative bg-brand-green py-32 overflow-hidden">
      <TornDivider position="top" />
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white uppercase">Our Key Ingredients</h2>
            
            <div className="space-y-8">
              {ingredients.map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-white transition-all group-hover:bg-white group-hover:text-brand-green">
                    {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6" })}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">{item.name}</h4>
                    <p className="text-white/70 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-[300px] h-[300px] md:w-[460px] md:h-[460px] rounded-full bg-brand-teal flex items-center justify-center text-white placeholder-block">
              [ Ingredient Visual ]
            </div>
          </div>
        </div>
      </div>

      <TornDivider position="bottom" />
    </section>
  )
}
