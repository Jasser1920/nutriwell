
"use client"

import React from 'react'
import { cn } from '@/lib/utils'

interface TornDividerProps {
  position: 'top' | 'bottom';
  className?: string;
  color?: string;
}

export function TornDivider({ position, className, color = "white" }: TornDividerProps) {
  return (
    <div 
      className={cn(
        "absolute left-0 w-full h-[60px] md:h-[80px] z-10 pointer-events-none overflow-hidden",
        position === 'top' ? "-top-1" : "-bottom-1 rotate-180",
        className
      )}
    >
      <svg 
        viewBox="0 0 1200 120" 
        preserveAspectRatio="none" 
        className="w-full h-full fill-current"
        style={{ color: color }}
      >
        <path d="M0,0 L1200,0 L1200,80 C1100,20 1000,100 900,40 C800,100 700,20 600,80 C500,20 400,100 300,40 C200,100 100,20 0,80 Z" />
      </svg>
    </div>
  )
}
