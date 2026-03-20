
"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { FloatingLeaves } from './FloatingLeaves'

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      <FloatingLeaves />
      
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="block text-[11px] font-bold tracking-[0.2em] text-brand-green uppercase mb-4">
            Increased Energy with Nutriwell
          </span>
          
          <h1 className="text-4xl md:text-7xl font-[800] leading-tight text-brand-dark mb-8 max-w-4xl mx-auto uppercase tracking-tighter">
            Natural Nutrition <br className="hidden md:block" /> Provided Way To Health
          </h1>

          <div className="flex justify-center mb-16">
            <button className="pill-button bg-brand-green text-white text-base shadow-lg shadow-brand-green/20 hover:shadow-brand-green/40">
              Shop Now
            </button>
          </div>
        </motion.div>

        {/* Product Stage */}
        <div className="relative mt-20 flex justify-center">
          {/* Semicircle backdrop */}
          <div className="absolute bottom-0 w-[320px] h-[160px] md:w-[600px] md:h-[300px] bg-brand-green rounded-t-full -z-0" />
          
          {/* Main Product */}
          <motion.div 
            className="relative z-10 w-[280px] h-[320px] md:w-[320px] md:h-[360px] placeholder-block shadow-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            [ Product Jars ]
          </motion.div>

          {/* Floating Ingredients */}
          <motion.div 
            className="absolute left-[5%] md:left-[25%] top-[20%] w-24 h-24 md:w-32 md:h-32 rounded-full placeholder-block border-4 border-white shadow-lg hidden md:flex"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            [ Ingredient ]
          </motion.div>
          
          <motion.div 
            className="absolute right-[5%] md:right-[25%] bottom-[10%] w-20 h-20 md:w-28 md:h-28 rounded-full placeholder-block border-4 border-white shadow-lg hidden md:flex"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            [ Ingredient ]
          </motion.div>
        </div>
      </div>
    </section>
  )
}
