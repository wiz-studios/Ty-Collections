"use client"

import { useState, useMemo } from "react"
<<<<<<< HEAD
import { Search, Filter, Grid, List, X, Heart, Star, Sparkles, Eye } from "lucide-react"
=======
import { Search, Filter, Grid, List, X, Heart, Star, Sparkles } from 'lucide-react'
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
<<<<<<< HEAD
import { ThemeToggle } from "@/components/theme-toggle"
=======
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))]
  const colors = [...new Set(products.flatMap((p) => p.colors || []))]
  const sizes = [...new Set(products.flatMap((p) => p.sizes || []))]

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
=======
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))]
  const colors = [...new Set(products.flatMap(p => p.colors || []))]
  const sizes = [...new Set(products.flatMap(p => p.sizes || []))]

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false)
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesColor = !selectedColor || (product.colors?.includes(selectedColor) ?? false)
      const matchesSize = !selectedSize || (product.sizes?.includes(selectedSize) ?? false)
      const matchesFeatured = !showFeaturedOnly || product.featured
<<<<<<< HEAD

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
=======
      
      let matchesPrice = true
      if (priceRange) {
        const price = parseInt(product.price.replace(/[^\d]/g, ''))
        switch (priceRange) {
          case 'under-2000':
            matchesPrice = price < 2000
            break
          case '2000-2500':
            matchesPrice = price >= 2000 && price <= 2500
            break
          case 'over-2500':
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
    filteredProducts.forEach((product) => {
=======
    filteredProducts.forEach(product => {
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
      if (product.images && product.images.length > 0) {
        product.images.forEach((image, index) => {
          images.push({
            src: image,
            alt: `${product.name} - Image ${index + 1}`,
<<<<<<< HEAD
            product,
=======
            product
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          })
        })
      } else {
        images.push({
          src: product.image,
          alt: product.name,
<<<<<<< HEAD
          product,
=======
          product
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
    showFeaturedOnly,
  ].filter(Boolean).length

  return (
    <div className="min-h-screen bg-hero-section">
      {/* Navigation */}
      <nav className="nav-feminine sticky top-0 z-40 shadow-lg">
=======
    showFeaturedOnly
  ].filter(Boolean).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50/30 via-white to-rose-50/20">
      {/* Delicate background pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23f8b4c4' fillOpacity='0.06'%3E%3Cpath d='M60 60c0-16.569-13.431-30-30-30s-30 13.431-30 30 13.431 30 30 30 30-13.431 30-30zm30 0c0-16.569-13.431-30-30-30s-30 13.431-30 30 13.431 30 30 30 30-13.431 30-30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px'
        }} />
      </div>

      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-40 border-b border-pink-100/50">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
<<<<<<< HEAD
                <h1 className="text-2xl font-bold gradient-text font-playfair hover:scale-105 transition-transform duration-300">
=======
                <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent font-playfair hover:from-rose-700 hover:to-pink-700 transition-all duration-300">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  Ty Collections ✨
                </h1>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
<<<<<<< HEAD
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
=======
              <Link href="/" className="text-gray-700 hover:text-rose-600 transition-colors font-lato font-medium">
                Home
              </Link>
              <Link href="/shop" className="text-gray-700 hover:text-rose-600 transition-colors font-lato font-medium">
                Shop
              </Link>
              <Link href="/gallery" className="text-rose-600 font-semibold font-lato flex items-center gap-1">
                Gallery <Sparkles className="w-4 h-4" />
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-rose-600 transition-colors font-lato font-medium">
                About
              </Link>
              <Link href="/testimonials" className="text-gray-700 hover:text-rose-600 transition-colors font-lato font-medium">
                Reviews
              </Link>
              <Link href="/policies" className="text-gray-700 hover:text-rose-600 transition-colors font-lato font-medium">
                Policies
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-rose-600 transition-colors font-lato font-medium">
                Contact
              </Link>
            </div>
            <WhatsAppButton
              message="Hi! I'm browsing your gallery and interested in your dresses"
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white hidden sm:flex shadow-lg border-0 font-medium"
            >
              Chat Now 💕
            </WhatsAppButton>
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          </div>
        </div>
      </nav>

      {/* Page Header */}
<<<<<<< HEAD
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
=======
      <section className="bg-gradient-to-br from-rose-100/50 via-pink-50/30 to-white py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-rose-200/30 text-6xl">📸</div>
        <div className="absolute top-20 right-20 text-pink-200/30 text-4xl">✨</div>
        <div className="absolute bottom-10 left-1/4 text-rose-200/30 text-5xl">💖</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent font-playfair mb-6">
            Dress Gallery
          </h1>
          <p className="text-xl text-gray-600 font-lato max-w-3xl mx-auto mb-8 leading-relaxed">
            Browse through our complete collection of beautiful bubble dresses. Click on any image to see it in full size and get all the details you need. 💕
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-pink-100/50">
              <span className="text-2xl font-bold text-rose-600">{allImages.length}</span>
              <span className="text-gray-600 ml-2 font-lato">Photos</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-pink-100/50">
              <span className="text-2xl font-bold text-pink-600">{filteredProducts.length}</span>
              <span className="text-gray-600 ml-2 font-lato">Dresses</span>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-pink-100/50">
              <span className="text-2xl font-bold text-rose-500">{products.filter(p => p.featured).length}</span>
              <span className="text-gray-600 ml-2 font-lato">Featured</span>
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
<<<<<<< HEAD
      <section className="py-8 nav-feminine border-b border-dusty-rose/20">
=======
      <section className="py-8 bg-white/80 backdrop-blur-sm border-b border-pink-100/50">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md mx-auto">
<<<<<<< HEAD
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dusty-rose w-5 h-5" />
=======
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
              <Input
                type="text"
                placeholder="Search dresses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
<<<<<<< HEAD
                className="input-feminine pl-10"
=======
                className="pl-10 border-2 border-rose-200 focus:border-rose-400 rounded-full bg-white/90 backdrop-blur-sm"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
              />
            </div>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
<<<<<<< HEAD
              <span className="text-sm font-medium text-charcoal-light flex items-center">
                <Filter className="w-4 h-4 mr-1" />
                Category:
              </span>
              {categories.map((category) => (
=======
              <span className="text-sm font-medium text-gray-600 flex items-center">
                <Filter className="w-4 h-4 mr-1" />
                Category:
              </span>
              {categories.map(category => (
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
<<<<<<< HEAD
                  className={
                    selectedCategory === category
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
=======
                  className={selectedCategory === category 
                    ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0" 
                    : "border-rose-200 text-rose-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
              <span className="text-sm font-medium text-charcoal-light">Colors:</span>
              {colors.slice(0, 6).map((color) => (
=======
              <span className="text-sm font-medium text-gray-600">Colors:</span>
              {colors.slice(0, 6).map(color => (
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                <Button
                  key={color}
                  variant={selectedColor === color ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedColor(selectedColor === color ? null : color)}
<<<<<<< HEAD
                  className={
                    selectedColor === color
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
=======
                  className={selectedColor === color 
                    ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0" 
                    : "border-rose-200 text-rose-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  }
                >
                  {color}
                </Button>
              ))}
            </div>

            {/* Size Filter */}
            <div className="flex flex-wrap gap-2 items-center">
<<<<<<< HEAD
              <span className="text-sm font-medium text-charcoal-light">Sizes:</span>
              {sizes.map((size) => (
=======
              <span className="text-sm font-medium text-gray-600">Sizes:</span>
              {sizes.map(size => (
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSize(selectedSize === size ? null : size)}
<<<<<<< HEAD
                  className={
                    selectedSize === size
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
=======
                  className={selectedSize === size 
                    ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0" 
                    : "border-rose-200 text-rose-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
              <span className="text-sm font-medium text-charcoal-light">Price:</span>
              {[
                { value: "under-2000", label: "Under KES 2,000" },
                { value: "2000-2500", label: "KES 2,000-2,500" },
                { value: "over-2500", label: "Over KES 2,500" },
              ].map((range) => (
=======
              <span className="text-sm font-medium text-gray-600">Price:</span>
              {[
                { value: 'under-2000', label: 'Under KES 2,000' },
                { value: '2000-2500', label: 'KES 2,000-2,500' },
                { value: 'over-2500', label: 'Over KES 2,500' }
              ].map(range => (
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                <Button
                  key={range.value}
                  variant={priceRange === range.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPriceRange(priceRange === range.value ? null : range.value)}
<<<<<<< HEAD
                  className={
                    priceRange === range.value
                      ? "btn-feminine"
                      : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
=======
                  className={priceRange === range.value 
                    ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0" 
                    : "border-rose-200 text-rose-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
              className={
                showFeaturedOnly
                  ? "btn-feminine"
                  : "glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
=======
              className={showFeaturedOnly 
                ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0" 
                : "border-rose-200 text-rose-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
                  <Badge variant="secondary" className="bg-dusty-rose/20 text-dusty-rose">
                    {activeFiltersCount} filter{activeFiltersCount !== 1 ? "s" : ""} active
=======
                  <Badge variant="secondary" className="bg-rose-100 text-rose-700">
                    {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
<<<<<<< HEAD
                    className="text-dusty-rose hover:text-dusty-rose-dark hover:bg-dusty-rose/10"
=======
                    className="text-rose-600 hover:text-rose-700 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  >
                    <X className="w-4 h-4 mr-1" />
                    Clear all
                  </Button>
                </div>
              )}
<<<<<<< HEAD
              <p className="text-sm text-charcoal-light">
                Showing {allImages.length} photo{allImages.length !== 1 ? "s" : ""} from {filteredProducts.length} dress
                {filteredProducts.length !== 1 ? "es" : ""}
=======
              <p className="text-sm text-gray-600">
                Showing {allImages.length} photo{allImages.length !== 1 ? 's' : ''} from {filteredProducts.length} dress{filteredProducts.length !== 1 ? 'es' : ''}
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
              </p>
            </div>

            {/* View Mode Toggle */}
<<<<<<< HEAD
            <div className="flex glass-morphism rounded-lg overflow-hidden feminine-shadow">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md"
                    : "text-charcoal hover:bg-dusty-rose/10"
=======
            <div className="flex border-2 border-rose-200 rounded-lg overflow-hidden shadow-sm">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 transition-all duration-300 ${
                  viewMode === "grid" 
                    ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md" 
                    : "text-gray-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 transition-all duration-300 ${
<<<<<<< HEAD
                  viewMode === "list"
                    ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md"
                    : "text-charcoal hover:bg-dusty-rose/10"
=======
                  viewMode === "list" 
                    ? "bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-md" 
                    : "text-gray-600 hover:bg-rose-50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
<<<<<<< HEAD
      <section className="py-16 bg-products-section relative">
        <div className="absolute inset-0 rose-petals opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {allImages.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">💔</div>
              <h3 className="text-2xl font-bold text-charcoal mb-4 font-playfair">No dresses found</h3>
              <p className="text-charcoal-light mb-6 font-lato">Try adjusting your filters to see more results</p>
              <Button onClick={clearFilters} className="btn-feminine">
=======
      <section className="py-16 bg-gradient-to-br from-white via-pink-50/20 to-rose-50/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {allImages.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">💔</div>
              <h3 className="text-2xl font-bold text-gray-600 mb-4 font-playfair">No dresses found</h3>
              <p className="text-gray-500 mb-6 font-lato">Try adjusting your filters to see more results</p>
              <Button onClick={clearFilters} className="bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                Clear Filters
              </Button>
            </div>
          ) : (
<<<<<<< HEAD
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
=======
            <div className={
              viewMode === "grid" 
                ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" 
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            }>
              {allImages.map((image, index) => (
                <div
                  key={index}
                  className="group cursor-pointer bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-pink-100/50"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD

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
=======
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h4 className="font-semibold font-playfair text-lg mb-1">{image.product.name}</h4>
                      <p className="text-sm font-lato">{image.product.price}</p>
                    </div>
                    {image.product.featured && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>
                  {viewMode === "list" && (
                    <div className="p-6">
                      <h4 className="font-semibold text-lg mb-2 font-playfair text-gray-800">{image.product.name}</h4>
                      <p className="text-2xl font-bold text-rose-600 mb-3 font-lato">{image.product.price}</p>
                      {image.product.description && (
                        <p className="text-gray-600 text-sm mb-4 font-lato">{image.product.description}</p>
                      )}
                      <WhatsAppButton
                        message={image.product.whatsappText}
                        className="bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white border-0 w-full"
                        size="sm"
                      >
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
          <div className="card-feminine max-w-4xl w-full max-h-[90vh] overflow-y-auto feminine-shadow-xl">
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 glass-morphism-strong rounded-full p-2 hover:bg-white/50 transition-colors feminine-shadow"
              >
                <X className="w-6 h-6 text-charcoal" />
=======
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-6 h-6 text-gray-600" />
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
                  <h3 className="text-3xl font-bold text-charcoal font-playfair mb-2">{selectedImage.product.name}</h3>
                  <p className="text-3xl font-bold text-dusty-rose font-lato">{selectedImage.product.price}</p>
                </div>
                {selectedImage.product.featured && (
                  <Badge className="btn-feminine text-white">
=======
                  <h3 className="text-3xl font-bold text-gray-800 font-playfair mb-2">{selectedImage.product.name}</h3>
                  <p className="text-3xl font-bold text-rose-600 font-lato">{selectedImage.product.price}</p>
                </div>
                {selectedImage.product.featured && (
                  <Badge className="bg-gradient-to-r from-rose-400 to-pink-400 text-white border-0">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                    <Star className="w-4 h-4 mr-1" />
                    Featured
                  </Badge>
                )}
              </div>
<<<<<<< HEAD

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
=======
              
              {selectedImage.product.description && (
                <p className="text-gray-600 mb-6 font-lato leading-relaxed">{selectedImage.product.description}</p>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {selectedImage.product.colors && selectedImage.product.colors.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 font-playfair">Available Colors</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.product.colors.map((color: string) => (
                        <Badge key={color} variant="outline" className="border-rose-200 text-rose-600">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                          {color}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
<<<<<<< HEAD

                {selectedImage.product.sizes && selectedImage.product.sizes.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-charcoal mb-3 font-playfair">Available Sizes</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.product.sizes.map((size: string) => (
                        <Badge key={size} variant="outline" className="border-dusty-rose text-dusty-rose">
=======
                
                {selectedImage.product.sizes && selectedImage.product.sizes.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 font-playfair">Available Sizes</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.product.sizes.map((size: string) => (
                        <Badge key={size} variant="outline" className="border-rose-200 text-rose-600">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                          {size}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
<<<<<<< HEAD

                {selectedImage.product.category && (
                  <div>
                    <h4 className="font-semibold text-charcoal mb-3 font-playfair">Category</h4>
                    <Badge variant="outline" className="border-dusty-rose text-dusty-rose">
=======
                
                {selectedImage.product.category && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3 font-playfair">Category</h4>
                    <Badge variant="outline" className="border-rose-200 text-rose-600">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                      {selectedImage.product.category}
                    </Badge>
                  </div>
                )}
              </div>
<<<<<<< HEAD

              <div className="flex flex-col sm:flex-row gap-4">
                <WhatsAppButton
                  message={selectedImage.product.whatsappText}
                  className="flex-1 py-3 text-lg font-medium"
=======
              
              <div className="flex flex-col sm:flex-row gap-4">
                <WhatsAppButton
                  message={selectedImage.product.whatsappText}
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white border-0 flex-1 py-3 text-lg font-medium"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                >
                  Order This Dress 💕
                </WhatsAppButton>
                <Button
                  variant="outline"
                  onClick={() => setSelectedImage(null)}
<<<<<<< HEAD
                  className="glass-morphism border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white py-3 px-8"
=======
                  className="border-2 border-rose-200 text-rose-600 hover:bg-rose-50 py-3 px-8"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                >
                  Continue Browsing
                </Button>
              </div>
<<<<<<< HEAD

              <p className="text-sm text-charcoal-light text-center mt-4 font-lato">
=======
              
              <p className="text-sm text-gray-500 text-center mt-4 font-lato">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                ✨ From KES 100 delivery • 💖 Secure pre-payment required
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions Section */}
<<<<<<< HEAD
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
=======
      <section className="py-16 bg-gradient-to-br from-rose-100/40 via-pink-50/30 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent font-playfair mb-8">
            How to Use Our Gallery 💫
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100/50">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="font-semibold text-lg mb-2 font-playfair text-gray-800">Search & Filter</h3>
              <p className="text-gray-600 font-lato">Use the search bar and filters to find exactly what you're looking for</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100/50">
              <div className="text-4xl mb-4">📸</div>
              <h3 className="font-semibold text-lg mb-2 font-playfair text-gray-800">Click to Enlarge</h3>
              <p className="text-gray-600 font-lato">Click any image to see it full-size with complete product details</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100/50">
              <div className="text-4xl mb-4">💕</div>
              <h3 className="font-semibold text-lg mb-2 font-playfair text-gray-800">Order Instantly</h3>
              <p className="text-gray-600 font-lato">Use WhatsApp buttons to order directly from any image</p>
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I'm browsing your gallery and interested in ordering a dress 💕" />
    </div>
  )
}
