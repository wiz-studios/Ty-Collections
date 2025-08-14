"use client"

import { useState, useMemo } from "react"
import { Search, Filter, Grid, List, X, Heart, Star, Sparkles, Eye } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { ThemeToggle } from "@/components/theme-toggle"
import { products } from "@/lib/products"

export default function GalleryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<string | null>(null)
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedImage, setSelectedImage] = useState<{
    src: string
    alt: string
    product: any
  } | null>(null)

  // Get all unique values for filters
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))]
  const colors = [...new Set(products.flatMap((p) => p.colors || []))]
  const sizes = [...new Set(products.flatMap((p) => p.sizes || []))]

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesColor = !selectedColor || (product.colors?.includes(selectedColor) ?? false)
      const matchesSize = !selectedSize || (product.sizes?.includes(selectedSize) ?? false)
      const matchesFeatured = !showFeaturedOnly || product.featured

      let matchesPrice = true
      if (priceRange) {
        const price = Number.parseInt(product.price.replace(/[^\d]/g, ""))
        switch (priceRange) {
          case "under-2000":
            matchesPrice = price < 2000
            break
          case "2000-2500":
            matchesPrice = price >= 2000 && price <= 2500
            break
          case "over-2500":
            matchesPrice = price > 2500
            break
        }
      }

      return matchesSearch && matchesCategory && matchesColor && matchesSize && matchesFeatured && matchesPrice
    })
  }, [searchTerm, selectedCategory, selectedColor, selectedSize, priceRange, showFeaturedOnly])

  // Get all images from filtered products
  const allImages = useMemo(() => {
    const images: Array<{ src: string; alt: string; product: any }> = []
    filteredProducts.forEach((product) => {
      if (product.images && product.images.length > 0) {
        product.images.forEach((image, index) => {
          images.push({
            src: image,
            alt: `${product.name} - Image ${index + 1}`,
            product,
          })
        })
      } else {
        images.push({
          src: product.image,
          alt: product.name,
          product,
        })
      }
    })
    return images
  }, [filteredProducts])

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategory(null)
    setSelectedColor(null)
    setSelectedSize(null)
    setPriceRange(null)
    setShowFeaturedOnly(false)
  }

  const activeFiltersCount = [
    searchTerm,
    selectedCategory,
    selectedColor,
    selectedSize,
    priceRange,
    showFeaturedOnly,
  ].filter(Boolean).length

  return (
    <div className="min-h-screen bg-hero-section">
      {/* Navigation */}
      <nav className="nav-feminine sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-2xl font-bold gradient-text font-playfair hover:scale-105 transition-transform duration-300">
                  Ty Collections ✨
                </h1>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Home
              </Link>
              <Link
                href="/shop"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Shop
              </Link>
              <Link href="/gallery" className="text-dusty-rose font-semibold font-lato flex items-center gap-1">
                Gallery <Sparkles className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                About
              </Link>
              <Link
                href="/testimonials"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Reviews
              </Link>
              <Link
                href="/policies"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Policies
              </Link>
              <Link
                href="/contact"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <WhatsAppButton
                message="Hi! I'm browsing your gallery and interested in your dresses"
                className="hidden sm:flex"
              >
                Chat Now 💕
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="bg-hero-section py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">📸</div>
        <div className="absolute top-20 right-20 text-dusty-rose/20 text-4xl float-animation">✨</div>
        <div className="absolute bottom-10 left-1/4 text-dusty-rose/20 text-5xl sparkle-animation">💖</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-5xl lg:text-6xl font-bold gradient-text font-playfair mb-6">Dress Gallery</h1>
          <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto mb-8 leading-relaxed">
            Browse through our complete collection of beautiful bubble dresses. Click on any image to see it in full
            size and get all the details you need. 💕
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="glass-morphism rounded-full px-6 py-3 feminine-shadow">
              <span className="text-2xl font-bold text-dusty-rose">{allImages.length}</span>
              <span className="text-charcoal-light ml-2 font-lato">Photos</span>
            </div>
            <div className="glass-morphism rounded-full px-6 py-3 feminine-shadow">
              <span className="text-2xl font-bold text-dusty-rose">{filteredProducts.length}</span>
              <span className="text-charcoal-light ml-2 font-lato">Dresses</span>
            </div>
            <div className="glass-morphism rounded-full px-6 py-3 feminine-shadow">
              <span className="text-2xl font-bold text-dusty-rose">{products.filter((p) => p.featured).length}</span>
              <span className="text-charcoal-light ml-2 font-lato">Featured</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 nav-feminine border-b border-dusty-rose/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dusty-rose w-5 h-5" />
              <Input
                type="text"
                placeholder="Search dresses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-feminine pl-10"
              />
            </div>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-charcoal-light flex items-center">
                <Filter className="w-4 h-4 mr-1" />
                Category:
              </span>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                  className={
                    selectedCategory === category
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-6">
            {/* Color Filter */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm font-medium text-charcoal-light">Colors:</span>
              {colors.slice(0, 6).map((color) => (
                <Button
                  key={color}
                  variant={selectedColor === color ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedColor(selectedColor === color ? null : color)}
                  className={
                    selectedColor === color
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
                  }
                >
                  {color}
                </Button>
              ))}
            </div>

            {/* Size Filter */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm font-medium text-charcoal-light">Sizes:</span>
              {sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                  className={
                    selectedSize === size
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
                  }
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-6">
            {/* Price Filter */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm font-medium text-charcoal-light">Price:</span>
              {[
                { value: "under-2000", label: "Under KES 2,000" },
                { value: "2000-2500", label: "KES 2,000-2,500" },
                { value: "over-2500", label: "Over KES 2,500" },
              ].map((range) => (
                <Button
                  key={range.value}
                  variant={priceRange === range.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPriceRange(priceRange === range.value ? null : range.value)}
                  className={
                    priceRange === range.value
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
                  }
                >
                  {range.label}
                </Button>
              ))}
            </div>

            {/* Featured Toggle */}
            <Button
              variant={showFeaturedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
              className={
                showFeaturedOnly
                  ? "btn-feminine"
                  : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
              }
            >
              <Star className="w-4 h-4 mr-1" />
              Featured Only
            </Button>
          </div>

          {/* Active Filters & Controls */}
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              {activeFiltersCount > 0 && (
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-dusty-rose/20 text-dusty-rose">
                    {activeFiltersCount} filter{activeFiltersCount !== 1 ? "s" : ""} active
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-dusty-rose hover:text-dusty-rose-dark hover:bg-dusty-rose/10"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Clear all
                  </Button>
                </div>
              )}
              <p className="text-sm text-charcoal-light">
                Showing {allImages.length} photo{allImages.length !== 1 ? "s" : ""} from {filteredProducts.length} dress
                {filteredProducts.length !== 1 ? "es" : ""}
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex glass-morphism rounded-lg overflow-hidden feminine-shadow">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md"
                    : "text-charcoal hover:bg-dusty-rose/10"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md"
                    : "text-charcoal hover:bg-dusty-rose/10"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-products-section relative">
        <div className="absolute inset-0 rose-petals opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {allImages.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">💔</div>
              <h3 className="text-2xl font-bold text-charcoal mb-4 font-playfair">No dresses found</h3>
              <p className="text-charcoal-light mb-6 font-lato">Try adjusting your filters to see more results</p>
              <Button onClick={clearFilters} className="btn-feminine">
                Clear Filters
              </Button>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                  : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              }
            >
              {allImages.map((image, index) => (
                <div
                  key={index}
                  className="group cursor-pointer card-feminine rounded-xl overflow-hidden hover-lift hover-glow"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      width={viewMode === "grid" ? 300 : 400}
                      height={viewMode === "grid" ? 400 : 500}
                      className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="glass-morphism-strong rounded-full p-3">
                        <Eye className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {image.product.featured && (
                        <Badge className="btn-feminine text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      <button className="glass-morphism rounded-full p-2 hover:bg-white/50 transition-colors">
                        <Heart className="w-4 h-4 text-dusty-rose" />
                      </button>
                    </div>
                  </div>
                  {viewMode === "list" && (
                    <div className="p-6">
                      <h4 className="font-semibold text-lg mb-2 font-playfair text-charcoal">{image.product.name}</h4>
                      <p className="text-2xl font-bold text-dusty-rose mb-3 font-lato">{image.product.price}</p>
                      {image.product.description && (
                        <p className="text-charcoal-light text-sm mb-4 font-lato">{image.product.description}</p>
                      )}
                      <WhatsAppButton message={image.product.whatsappText} className="w-full" size="sm">
                        Order Now 💕
                      </WhatsAppButton>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card-feminine max-w-4xl w-full max-h-[90vh] overflow-y-auto feminine-shadow-xl">
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 glass-morphism-strong rounded-full p-2 hover:bg-white/50 transition-colors feminine-shadow"
              >
                <X className="w-6 h-6 text-charcoal" />
              </button>
              <Image
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.alt}
                width={800}
                height={1000}
                className="w-full h-auto max-h-[60vh] object-cover rounded-t-2xl"
              />
            </div>
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-charcoal font-playfair mb-2">{selectedImage.product.name}</h3>
                  <p className="text-3xl font-bold text-dusty-rose font-lato">{selectedImage.product.price}</p>
                </div>
                {selectedImage.product.featured && (
                  <Badge className="btn-feminine text-white">
                    <Star className="w-4 h-4 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>

              {selectedImage.product.description && (
                <p className="text-charcoal-light mb-6 font-lato leading-relaxed">
                  {selectedImage.product.description}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {selectedImage.product.colors && selectedImage.product.colors.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-charcoal mb-3 font-playfair">Available Colors</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.product.colors.map((color: string) => (
                        <Badge key={color} variant="outline" className="border-dusty-rose text-dusty-rose">
                          {color}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedImage.product.sizes && selectedImage.product.sizes.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-charcoal mb-3 font-playfair">Available Sizes</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.product.sizes.map((size: string) => (
                        <Badge key={size} variant="outline" className="border-dusty-rose text-dusty-rose">
                          {size}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {selectedImage.product.category && (
                  <div>
                    <h4 className="font-semibold text-charcoal mb-3 font-playfair">Category</h4>
                    <Badge variant="outline" className="border-dusty-rose text-dusty-rose">
                      {selectedImage.product.category}
                    </Badge>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <WhatsAppButton
                  message={selectedImage.product.whatsappText}
                  className="flex-1 py-3 text-lg font-medium"
                >
                  Order This Dress 💕
                </WhatsAppButton>
                <Button
                  variant="outline"
                  onClick={() => setSelectedImage(null)}
                  className="glass-morphism border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white py-3 px-8"
                >
                  Continue Browsing
                </Button>
              </div>

              <p className="text-sm text-charcoal-light text-center mt-4 font-lato">
                ✨ From KES 100 delivery • 💖 Secure pre-payment required
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions Section */}
      <section className="py-16 bg-features-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold gradient-text font-playfair mb-8">How to Use Our Gallery 💫</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-feminine p-6 hover-lift">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="font-semibold text-lg mb-2 font-playfair text-charcoal">Search & Filter</h3>
              <p className="text-charcoal-light font-lato">
                Use the search bar and filters to find exactly what you're looking for
              </p>
            </div>
            <div className="card-feminine p-6 hover-lift">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="font-semibold text-lg mb-2 font-playfair text-charcoal">Click to Enlarge</h3>
              <p className="text-charcoal-light font-lato">
                Click any image to see it full-size with complete product details
              </p>
            </div>
            <div className="card-feminine p-6 hover-lift">
              <div className="text-4xl mb-4">💕</div>
              <h3 className="font-semibold text-lg mb-2 font-playfair text-charcoal">Order Instantly</h3>
              <p className="text-charcoal-light font-lato">Use WhatsApp buttons to order directly from any image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I'm browsing your gallery and interested in ordering a dress 💕" />
    </div>
  )
}
