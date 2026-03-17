
"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Send, MapPin, Phone, Mail } from 'lucide-react'

{/* GET IN TOUCH SECTION */}
export function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border">
          <div className="flex flex-col lg:flex-row">
            <div className="bg-primary p-12 lg:w-2/5 text-primary-foreground space-y-8">
              <h2 className="text-3xl font-bold">Get In Touch</h2>
              <p className="text-primary-foreground/80">Have questions about our supplements or your order? Our expert support team is here to help.</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <MapPin className="h-6 w-6 shrink-0" />
                  <span>123 Wellness Way, Boulder, CO 80301</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 shrink-0" />
                  <span>+1 (800) NUTRI-WELL</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 shrink-0" />
                  <span>hello@nutriwellthrive.com</span>
                </div>
              </div>
            </div>
            
            <div className="p-12 lg:w-3/5">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Question about Vita-Boost" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="How can we assist you today?" rows={4} />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 h-12">
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
