
"use client"

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const products = [
  { id: 1, name: "Vita-Boost Gold", category: "latest", price: "$34.99", desc: "Complete daily multivitamin for active lifestyles.", imgId: 'product-supplement-1' },
  { id: 2, name: "Focus Pro", category: "popular", price: "$45.99", desc: "Nootropic blend for enhanced mental clarity.", imgId: 'product-supplement-2' },
  { id: 3, name: "Rest & Recovery", category: "recommended", price: "$29.99", desc: "Deep sleep formula with magnesium and ashwagandha.", imgId: 'product-supplement-3' },
  { id: 4, name: "Omni-Immune", category: "popular", price: "$39.99", desc: "Maximum strength immune system support.", imgId: 'product-supplement-1' },
  { id: 5, name: "Flex Joint", category: "recommended", price: "$42.99", desc: "Science-backed joint health and mobility.", imgId: 'product-supplement-2' },
  { id: 6, name: "Pure Protein+", category: "latest", price: "$54.99", desc: "Isolated whey protein with digestive enzymes.", imgId: 'product-supplement-3' },
]

{/* PRODUCT CATALOG DISPLAY SECTION */}
export function Products() {
  const getProductImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

  const renderProductGrid = (category: string) => {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    return (
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <Card key={product.id} className="group overflow-hidden border-none shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image 
                src={getProductImage(product.imgId)} 
                alt={product.name} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-primary font-semibold">{product.category.toUpperCase()}</Badge>
              </div>
            </div>
            <CardHeader className="p-6">
              <CardTitle className="text-xl">{product.name}</CardTitle>
              <CardDescription>{product.desc}</CardDescription>
            </CardHeader>
            <CardContent className="px-6 pb-2">
              <p className="text-2xl font-bold text-primary">{product.price}</p>
            </CardContent>
            <CardFooter className="p-6">
              <Button className="w-full bg-accent hover:bg-accent/90">Add to Cart</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-headline text-3xl font-bold mb-4">The NutriWell Collection</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">Discover our range of premium supplements tailored to your unique wellness goals.</p>
        
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-12 bg-muted/50 p-1">
            <TabsTrigger value="all" className="px-8">All Products</TabsTrigger>
            <TabsTrigger value="latest" className="px-8">Latest</TabsTrigger>
            <TabsTrigger value="popular" className="px-8">Popular</TabsTrigger>
            <TabsTrigger value="recommended" className="px-8">Recommended</TabsTrigger>
          </TabsList>
          <TabsContent value="all">{renderProductGrid('all')}</TabsContent>
          <TabsContent value="latest">{renderProductGrid('latest')}</TabsContent>
          <TabsContent value="popular">{renderProductGrid('popular')}</TabsContent>
          <TabsContent value="recommended">{renderProductGrid('recommended')}</TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
