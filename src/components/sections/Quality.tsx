
"use client"

import React from 'react'
import { CheckCircle2 } from 'lucide-react'

{/* QUALITY YOU CAN TRUST SECTION */}
export function Quality() {
  const certifications = [
    { name: "GMP Certified", desc: "Good Manufacturing Practices compliant for guaranteed safety." },
    { name: "ISO 9001", desc: "Global standards for quality management and consistent excellence." },
    { name: "Lab Tested", desc: "Third-party verified for purity, potency, and label accuracy." },
    { name: "Ethically Sourced", desc: "Sustainable harvesting and fair trade ingredient partnerships." }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold">Quality You Can Trust</h2>
            <p className="text-muted-foreground text-lg">
              We hold ourselves to the highest standards in the industry. Our commitment to quality ensures that every capsule, powder, and drop you take is as effective as it is safe.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span>Rigorous raw material inspection</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span>Clean-room manufacturing environments</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span>Full traceability from seed to shelf</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border shadow-sm transition-transform hover:-translate-y-1">
                <h4 className="font-bold text-lg mb-2 text-primary">{cert.name}</h4>
                <p className="text-sm text-muted-foreground">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
