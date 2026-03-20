
"use client"

import React from 'react'
import { motion } from 'framer-motion'

export function FloatingLeaves() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden lg:block">
      {/* Top Left */}
      <motion.div 
        className="absolute top-[10%] left-[5%]"
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <LeafIcon className="w-24 h-24 text-brand-teal opacity-60" />
      </motion.div>

      {/* Top Right */}
      <motion.div 
        className="absolute top-[15%] right-[8%]"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <LeafIcon className="w-32 h-32 text-brand-green opacity-40 rotate-45" />
      </motion.div>

      {/* Bottom Left */}
      <motion.div 
        className="absolute bottom-[20%] left-[10%]"
        animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <LeafIcon className="w-20 h-20 text-brand-green opacity-50 -rotate-12" />
      </motion.div>
    </div>
  )
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21,11C21,16.52 16.52,21 11,21C5.48,21 1,16.52 1,11C1,5.48 5.48,1 11,1C11,1 12,1 12,1C12,1 12,2 12,2C12,7.52 16.52,12 22,12C22,12 22,11 22,11C22,11 21,11 21,11Z" />
    </svg>
  )
}
