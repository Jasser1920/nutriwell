
"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, Search, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-[100] transition-all duration-300 bg-white",
      scrolled ? "h-16 shadow-md" : "h-20 border-b border-gray-100"
    )}>
      <div className="container mx-auto h-full px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-brand-dark flex items-center gap-1">
          <span className="text-brand-green">✦</span> Nutriwell
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {['Home', 'Features', 'Product', 'Ingredient', 'Pricing', 'Shop', 'News', 'Contacts'].map((link) => (
            <Link 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className={cn(
                "text-sm font-semibold transition-colors hover:text-brand-green",
                link === 'Home' ? "text-brand-green" : "text-brand-dark"
              )}
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="text-brand-dark hover:text-brand-green transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="relative text-brand-dark hover:text-brand-green transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-brand-green text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-white cursor-pointer hover:bg-brand-green/90 transition-colors hidden md:flex">
            <span className="text-sm font-bold">JD</span>
          </div>
          <button className="lg:hidden text-brand-dark">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  )
}
