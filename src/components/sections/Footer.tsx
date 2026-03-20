
"use client"

import React from 'react'
import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        {/* Top Accent Line */}
        <div className="h-[2px] w-full bg-brand-green mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-extrabold flex items-center gap-1 mb-6">
              <span className="text-brand-green">✦</span> Nutriwell
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-[280px]">
              We believe in the power of nature combined with rigorous science to heal and energize.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-wrap justify-between gap-8">
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm text-brand-green">Navigation</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="#features">Features</Link></li>
                <li><Link href="#product">Products</Link></li>
                <li><Link href="#pricing">Pricing</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm text-brand-green">Support</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="#">Help Center</Link></li>
                <li><Link href="#">Terms of Use</Link></li>
                <li><Link href="#">Privacy Policy</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold uppercase tracking-widest text-sm text-brand-green">Company</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="#">Our Story</Link></li>
                <li><Link href="#">Journal</Link></li>
                <li><Link href="#">Careers</Link></li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-sm text-brand-green">Connect</h4>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-green transition-colors">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/40 uppercase tracking-widest font-bold">
            &copy; 2024 Nutriwell. All rights reserved.
          </p>
          <div className="flex gap-6 opacity-30">
            <div className="w-8 h-5 placeholder-block">[ VISA ]</div>
            <div className="w-8 h-5 placeholder-block">[ MC ]</div>
            <div className="w-8 h-5 placeholder-block">[ AMEX ]</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
