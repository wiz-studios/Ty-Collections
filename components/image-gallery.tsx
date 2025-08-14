"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButton } from "./whatsapp-button"
import { Star, Eye, Heart } from 'lucide-react'

interface GalleryImage {
  id: string
  src: string
  alt: string
  product: {
    id: string
    name: string
    price: number
    description: string
    featured: boolean
    category: string
    sizes: string[]
    colors: string[]
  }
  category: string
  featured: boolean
}

interface ImageGalleryProps {
  images: GalleryImage[]
  viewMode: "grid" | "list"
  onImageClick: (image: GalleryImage) => void
}

export function ImageGallery({ images, viewMode, onImageClick }: ImageGalleryProps) {
  const [likedImages, setLikedImages] = useState<Set<string>>(new Set())
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())

  const toggleLike = (imageId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const newLiked = new Set(likedImages)
    if (newLiked.has(imageId)) {
      newLiked.delete(imageId)
    } else {
      newLiked.add(imageId)
    }
    setLikedImages(newLiked)
  }

  const handleImageLoad = (imageId: string) => {
    setLoadedImages(prev => new Set(prev).add(imageId))
  }

  if (viewMode === "list") {
    return (
      <div className="space-y-6">
        {images.map((image) => (
          <Card key={image.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Image */}
              <div className="relative group cursor-pointer" onClick={() => onImageClick(image)}>
                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                  {!loadedImages.has(image.id) && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  )}
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onLoad={() => handleImageLoad(image.id)}
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                      <Eye className="w-6 h-6 text-charcoal" />
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    {image.featured && (
                      <Badge className="bg-dusty-rose text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                    <button
                      onClick={(e) => toggleLike(image.id, e)}
                      className="bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
                    >
                      <Heart 
                        className={`w-4 h-4 ${
                          likedImages.has(image.id) 
                            ? "text-red-500 fill-current" 
                            : "text-gray-600"
                        }`} 
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="md:col-span-2 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">
                      {image.product.name}
                    </h3>
                    <p className="text-2xl font-bold text-dusty-rose mb-4">
                      KES {image.product.price.toLocaleString()}
                    </p>
                  </div>
                </div>

                <p className="text-charcoal/80 font-lato mb-4 line-clamp-3">
                  {image.product.description}
                </p>

                {/* Product Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-2">Sizes</h4>
                    <div className="flex flex-wrap gap-1">
                      {image.product.sizes.slice(0, 3).map(size => (
                        <Badge key={size} variant="outline" className="text-xs">{size}</Badge>
                      ))}
                      {image.product.sizes.length > 3 && (
                        <Badge variant="outline" className="text-xs">+{image.product.sizes.length - 3}</Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-2">Colors</h4>
                    <div className="flex flex-wrap gap-1">
                      {image.product.colors.slice(0, 2).map(color => (
                        <Badge key={color} variant="outline" className="text-xs">{color}</Badge>
                      ))}
                      {image.product.colors.length > 2 && (
                        <Badge variant="outline" className="text-xs">+{image.product.colors.length - 2}</Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-charcoal mb-2">Category</h4>
                    <Badge variant="outline" className="text-xs">{image.product.category}</Badge>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onImageClick(image)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-charcoal px-4 py-2 rounded-md transition-colors flex items-center justify-center"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </button>
                  <WhatsAppButton
                    message={`Hi! I'm interested in the ${image.product.name} (KES ${image.product.price.toLocaleString()}) I saw in your gallery. Can you tell me more about sizes and delivery?`}
                    className="bg-dusty-rose hover:bg-dusty-rose/90 text-white flex-1"
                  >
                    Order Now
                  </WhatsAppButton>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  // Grid view
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((image) => (
        <Card key={image.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md">
          <CardContent className="p-0">
            <div className="relative cursor-pointer" onClick={() => onImageClick(image)}>
              <div className="aspect-square bg-gray-200 overflow-hidden">
                {!loadedImages.has(image.id) && (
                  <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                )}
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onLoad={() => handleImageLoad(image.id)}
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-6 h-6 text-charcoal" />
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  {image.featured && (
                    <Badge className="bg-dusty-rose text-white shadow-lg">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  <button
                    onClick={(e) => toggleLike(image.id, e)}
                    className="bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors shadow-lg"
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        likedImages.has(image.id) 
                          ? "text-red-500 fill-current" 
                          : "text-gray-600"
                      }`} 
                    />
                  </button>
                </div>

                {/* Quick Order Button on hover */}
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <WhatsAppButton
                    message={`Hi! I'm interested in the ${image.product.name} (KES ${image.product.price.toLocaleString()}) I saw in your gallery. Can you tell me more about sizes and delivery?`}
                    className="bg-white text-charcoal hover:bg-dusty-rose hover:text-white shadow-lg w-full"
                    size="sm"
                  >
                    Quick Order
                  </WhatsAppButton>
                </div>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2 line-clamp-2">
                {image.product.name}
              </h3>
              <p className="text-xl font-bold text-dusty-rose mb-3">
                KES {image.product.price.toLocaleString()}
              </p>

              {/* Quick Info */}
              <div className="flex items-center justify-between text-xs text-charcoal/60 mb-3">
                <span>{image.product.sizes.length} sizes</span>
                <span>{image.product.colors.length} colors</span>
                <Badge variant="outline" className="text-xs">{image.product.category}</Badge>
              </div>

              {/* Order Button */}
              <WhatsAppButton
                message={`Hi! I'm interested in the ${image.product.name} (KES ${image.product.price.toLocaleString()}) I saw in your gallery. Can you tell me more about sizes and delivery?`}
                className="bg-dusty-rose hover:bg-dusty-rose/90 text-white w-full"
                size="sm"
              >
                Order Now
              </WhatsAppButton>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
