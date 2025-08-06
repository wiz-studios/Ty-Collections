"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Heart, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import { WhatsAppButton } from "./whatsapp-button"
import { useState } from "react"

interface Product {
  id: number
  name: string
  price: string
  image: string
  images?: string[]
  whatsappText: string
  featured?: boolean
  colors?: string[]
  sizes?: string[]
}

interface ProductCardProps {
  product: Product
  showFeaturedBadge?: boolean
}

export function ProductCard({ product, showFeaturedBadge = true }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  return (
    <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden card-feminine hover-lift">
      <CardContent className="p-0 relative">
        {/* Delicate background pattern */}
        <div className="absolute inset-0 rose-petals opacity-20" />

        <div className="relative overflow-hidden rounded-t-lg">
          <div className="relative">
            <Image
              src={productImages[currentImageIndex] || "/placeholder.svg"}
              alt={`${product.name} - Image ${currentImageIndex + 1}`}
              width={300}
              height={400}
              className={`w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500 ${
                !imageLoaded ? "bg-gradient-to-br from-soft-cream to-dusty-rose-light animate-pulse" : ""
              }`}
              onLoad={() => setImageLoaded(true)}
            />

            {/* Soft gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image navigation arrows */}
            {productImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 glass-morphism rounded-full p-2 shadow-lg hover:bg-white/40 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4 text-dusty-rose" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 glass-morphism rounded-full p-2 shadow-lg hover:bg-white/40 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4 text-dusty-rose" />
                </button>

                {/* Image indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {productImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? "bg-white shadow-lg scale-125" 
                          : "bg-white/60 hover:bg-white/80"
                      }`}
                      aria-label={`View image ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Quick order button on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <WhatsAppButton
                message={product.whatsappText}
                className="glass-morphism text-dusty-rose hover:bg-white/50 hover:text-dusty-rose-dark shadow-xl border border-dusty-rose/30 font-medium rounded-full px-6 py-2"
                size="sm"
              >
                Quick Order ✨
              </WhatsAppButton>
            </div>
          </div>

          {/* Badges with feminine styling */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {product.featured && showFeaturedBadge && (
              <div className="bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg backdrop-blur-sm border border-white/20">
                ✨ Featured
              </div>
            )}
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="glass-morphism rounded-full p-2.5 hover:bg-white/50 hover:scale-110 transition-all duration-300 shadow-lg border border-dusty-rose/20"
            >
              <Heart className={`w-4 h-4 transition-colors duration-300 ${
                isLiked ? "text-dusty-rose fill-current" : "text-dusty-rose/60 hover:text-dusty-rose"
              }`} />
            </button>
          </div>

          <div className="absolute top-4 left-4">
            <div className="glass-morphism rounded-full p-2.5 shadow-lg border border-dusty-rose/20">
              <Star className="w-4 h-4 text-dusty-rose fill-current" />
            </div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-white/90 via-soft-cream/30 to-white/90">
          <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2 line-clamp-2 group-hover:text-dusty-rose transition-colors duration-300">
            {product.name}
          </h3>
          
          {/* Color options if available */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-charcoal-light font-lato">Colors:</span>
              <div className="flex gap-1">
                {product.colors.slice(0, 4).map((color, index) => (
                  <div
                    key={index}
                    className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: color.toLowerCase() }}
                    title={color}
                  />
                ))}
                {product.colors.length > 4 && (
                  <span className="text-xs text-charcoal-light ml-1">+{product.colors.length - 4}</span>
                )}
              </div>
            </div>
          )}

          <p className="text-2xl font-bold gradient-text mb-4 font-lato">
            {product.price}
          </p>

          {/* Main WhatsApp Button with feminine styling */}
          <WhatsAppButton
            message={product.whatsappText}
            className="btn-feminine w-full font-medium"
            fullWidth
          >
            Order Now 💕
          </WhatsAppButton>

          {/* Additional info with feminine touch */}
          <div className="mt-3 text-center">
            <p className="text-xs text-charcoal-light font-lato">
              ✨ From KES 100 delivery • 💖 Secure pre-payment
            </p>
            {productImages.length > 1 && (
              <p className="text-xs text-dusty-rose font-lato mt-1">
                📸 {productImages.length} photos • Hover to browse
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
