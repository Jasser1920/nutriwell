
"use client"

import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

{/* NAVIGATIONAL HEADER SECTION */}
export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tight text-primary">NutriWell</span>
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="#products" className="text-sm font-medium transition-colors hover:text-primary">Products</Link>
          <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">About</Link>
          <Link href="#why-us" className="text-sm font-medium transition-colors hover:text-primary">Why NutriWell</Link>
          <Link href="#testimonials" className="text-sm font-medium transition-colors hover:text-primary">Success Stories</Link>
          <Link href="#contact" className="text-sm font-medium transition-colors hover:text-primary">Contact</Link>
          <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90">Shop Now</Button>
        </div>

        <div className="md:hidden">
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
