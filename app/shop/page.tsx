"use client"
<<<<<<< HEAD
import { Grid, List, Sparkles, Heart } from "lucide-react"
=======
import { Grid, List, Sparkles, Heart } from 'lucide-react'
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
import Link from "next/link"
import { ProductSync } from "@/components/product-sync"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { useState } from "react"
<<<<<<< HEAD
import { ThemeToggle } from "@/components/theme-toggle"
=======
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  return (
<<<<<<< HEAD
    <div className="min-h-screen">
=======
    <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream">
      {/* Background Pattern */}
      <div className="fixed inset-0 floral-pattern opacity-20 pointer-events-none" />

>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
              <Link href="/shop" className="text-dusty-rose font-semibold font-lato flex items-center gap-1">
                Shop <Sparkles className="w-4 h-4" />
              </Link>
<<<<<<< HEAD
              <Link
                href="/gallery"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Gallery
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
                message="Hi! I'm browsing your shop and interested in your bubble dresses"
                className="hidden sm:flex"
              >
                Chat Now 💕
              </WhatsAppButton>
            </div>
=======
              <Link href="/gallery" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Gallery
              </Link>
              <Link href="/about" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                About
              </Link>
              <Link href="/testimonials" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Reviews
              </Link>
              <Link href="/policies" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Policies
              </Link>
              <Link href="/contact" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Contact
              </Link>
            </div>
            <WhatsAppButton
              message="Hi! I'm browsing your shop and interested in your bubble dresses"
              className="hidden sm:flex"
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
=======
      <section className="bg-gradient-to-br from-dusty-rose/20 via-soft-cream/50 to-white py-20 relative overflow-hidden">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">✨</div>
        <div className="absolute top-20 right-20 text-dusty-rose/20 text-4xl float-animation">💕</div>
        <div className="absolute bottom-10 left-1/4 text-dusty-rose/20 text-5xl sparkle-animation">🌸</div>
<<<<<<< HEAD

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-5xl lg:text-6xl font-bold gradient-text font-playfair mb-6">Our Dreamy Collection</h1>
          <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto mb-8 leading-relaxed">
            Discover our complete range of elegant bubble dresses, each one carefully crafted to make you feel beautiful
            and confident. Perfect for every occasion and style preference. ✨
=======
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-5xl lg:text-6xl font-bold gradient-text font-playfair mb-6">
            Our Dreamy Collection
          </h1>
          <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto mb-8 leading-relaxed">
            Discover our complete range of elegant bubble dresses, each one carefully crafted to make you feel beautiful and confident. Perfect for every occasion and style preference. ✨
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <WhatsAppButton
              message="Hi! I'm looking at your collection and would like help choosing the perfect dress for me"
              size="lg"
              className="px-8 py-3"
            >
              Get Personal Styling Help 💖
            </WhatsAppButton>
            <p className="text-sm text-charcoal-light font-lato flex items-center gap-1">
              <Heart className="w-4 h-4 text-dusty-rose" />
              Hover over dresses to see more photos
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Sort */}
<<<<<<< HEAD
      <section className="py-8 nav-feminine border-b border-dusty-rose/20">
=======
      <section className="py-8 bg-white/80 backdrop-blur-sm border-b border-dusty-rose/20">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <p className="text-charcoal font-lato font-medium">Showing all our beautiful dresses</p>
              <div className="text-sm text-charcoal-light font-lato flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-dusty-rose" />
                Delivery: From KES 100 within Nairobi
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* View Mode Toggle */}
<<<<<<< HEAD
              <div className="flex glass-morphism rounded-lg overflow-hidden shadow-sm">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-3 transition-all duration-300 ${
                    viewMode === "grid"
                      ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md"
=======
              <div className="flex border-2 border-dusty-rose/30 rounded-lg overflow-hidden shadow-sm">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-3 transition-all duration-300 ${
                    viewMode === "grid" 
                      ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md" 
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                      : "text-charcoal hover:bg-dusty-rose/10"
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
=======
                    viewMode === "list" 
                      ? "bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white shadow-md" 
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                      : "text-charcoal hover:bg-dusty-rose/10"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
<<<<<<< HEAD
      <section className="py-20 bg-products-section relative">
=======
      <section className="py-20 bg-gradient-to-br from-white via-soft-cream/20 to-white relative">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="absolute inset-0 rose-petals opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ProductSync showFeaturedOnly={false} />
        </div>
      </section>

      {/* Bulk Order Section */}
<<<<<<< HEAD
      <section className="py-20 bg-cta-section relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 text-dusty-rose/20 text-8xl float-animation">💐</div>
        <div className="absolute bottom-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">🌺</div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold gradient-text font-playfair mb-6">Ordering Multiple Dresses? 💕</h2>
          <p className="text-lg text-charcoal-light font-lato mb-6 leading-relaxed">
            Get special discounts when you order 3 or more dresses! Perfect for events, gifts, or building your dream
            wardrobe. Each dress is a masterpiece waiting to make you shine. ✨
=======
      <section className="py-20 bg-gradient-to-br from-dusty-rose/10 via-soft-cream/30 to-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 text-dusty-rose/20 text-8xl float-animation">💐</div>
        <div className="absolute bottom-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">🌺</div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold gradient-text font-playfair mb-6">
            Ordering Multiple Dresses? 💕
          </h2>
          <p className="text-lg text-charcoal-light font-lato mb-6 leading-relaxed">
            Get special discounts when you order 3 or more dresses! Perfect for events, gifts, or building your
            dream wardrobe. Each dress is a masterpiece waiting to make you shine. ✨
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          </p>
          <p className="text-sm text-charcoal-light font-lato mb-8 flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-dusty-rose" />
            Secure pre-payment required • Delivery from KES 100 within Nairobi
            <Heart className="w-4 h-4 text-dusty-rose" />
          </p>
          <WhatsAppButton
            message="Hi! I'm interested in ordering multiple bubble dresses. Can you tell me about bulk discounts and the payment process?"
            size="lg"
            className="px-10 py-4 text-lg"
          >
            Ask About Bulk Discounts 🛍️
          </WhatsAppButton>
        </div>
      </section>

      {/* Call to Action */}
<<<<<<< HEAD
      <section className="py-20 bg-features-section relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-5 left-5 text-dusty-rose/20 text-7xl float-animation">🦋</div>
        <div className="absolute bottom-5 right-5 text-dusty-rose/20 text-6xl sparkle-animation">🌸</div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold gradient-text font-playfair mb-6">Can't Find Your Dream Dress? 💫</h2>
          <p className="text-lg text-charcoal-light font-lato mb-10 leading-relaxed">
            Chat with us on WhatsApp and we'll help you find the perfect bubble dress for your style and occasion. Every
            woman deserves to feel absolutely beautiful! 💖
=======
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-5 left-5 text-dusty-rose/20 text-7xl float-animation">🦋</div>
        <div className="absolute bottom-5 right-5 text-dusty-rose/20 text-6xl sparkle-animation">🌸</div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold gradient-text font-playfair mb-6">
            Can't Find Your Dream Dress? 💫
          </h2>
          <p className="text-lg text-charcoal-light font-lato mb-10 leading-relaxed">
            Chat with us on WhatsApp and we'll help you find the perfect bubble dress for your style and occasion.
            Every woman deserves to feel absolutely beautiful! 💖
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <WhatsAppButton
              message="Hi! I'm looking for a specific style of bubble dress. Can you help me find something perfect for my needs?"
              size="lg"
              className="px-10 py-4 text-lg"
            >
              Get Personal Help 💕
            </WhatsAppButton>
            <Link href="/gallery">
<<<<<<< HEAD
              <button className="glass-morphism-strong border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white hover:border-dusty-rose px-10 py-4 bg-transparent transition-all duration-300 rounded-full font-medium text-lg feminine-shadow hover:feminine-shadow-lg">
=======
              <button className="border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white hover:border-dusty-rose px-10 py-4 bg-transparent transition-all duration-300 rounded-full font-medium text-lg shadow-lg hover:shadow-xl feminine-shadow">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                Browse Photo Gallery 📸
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I'm browsing your shop and interested in ordering a bubble dress 💕" />
    </div>
  )
}
