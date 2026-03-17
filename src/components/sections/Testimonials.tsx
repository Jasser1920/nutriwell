
"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Quote, Sparkles, Plus } from 'lucide-react'
import { generateMarketingTestimonial } from '@/ai/flows/generate-marketing-testimonial'
import { PlaceHolderImages } from '@/lib/placeholder-images'

{/* REAL RESULTS SECTION */}
export function Testimonials() {
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState([
    {
      name: "Sarah Jenkins",
      goal: "Increased Daily Energy",
      quote: "Vita-Boost Gold has completely changed my mornings. I no longer hit that 3 PM slump that used to derail my productivity.",
      imgId: 'testimonial-user-1'
    },
    {
      name: "David Chen",
      goal: "Better Sleep Quality",
      quote: "I've tried every sleep aid on the market. NutriWell's Rest & Recovery is the only one that helps me stay asleep without feeling groggy.",
      imgId: 'testimonial-user-2'
    }
  ])

  const getAvatar = (id?: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const result = await generateMarketingTestimonial({
        productType: "Energy Booster",
        userDemographics: "Busy software engineer, 30s",
        desiredOutcome: "Mental clarity and sustained focus"
      })
      
      const newTestimonial = {
        name: "AI Generated Voice",
        goal: "Mental Clarity",
        quote: result.testimonial,
        imgId: undefined
      }
      
      setList([newTestimonial, ...list])
    } catch (error) {
      console.error("Failed to generate testimonial", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-headline text-3xl font-bold mb-4">Real Results from Real People</h2>
            <p className="text-muted-foreground">Hear from our community about how NutriWell has impacted their daily lives and wellness journeys.</p>
          </div>
          <Button 
            onClick={handleGenerate} 
            disabled={loading}
            className="bg-primary/10 text-primary hover:bg-primary hover:text-white border-primary/20"
          >
            {loading ? "Generating..." : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                AI Testimonial Generator
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((t, idx) => (
            <Card key={idx} className="relative border-none shadow-sm bg-muted/20">
              <CardHeader className="flex flex-row items-center gap-4 p-6">
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={getAvatar(t.imgId)} />
                  <AvatarFallback>{t.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-xs text-primary font-medium">{t.goal}</p>
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                <p className="italic text-muted-foreground leading-relaxed">"{t.quote}"</p>
              </CardContent>
            </Card>
          ))}
          <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl bg-transparent border-muted-foreground/20 text-muted-foreground hover:bg-muted/10 transition-colors cursor-pointer group">
             <Plus className="h-8 w-8 mb-2 group-hover:scale-110 transition-transform" />
             <p className="font-medium">Share Your Success</p>
          </div>
        </div>
      </div>
    </section>
  )
}
