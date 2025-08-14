"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
<<<<<<< HEAD
import { Star, Heart, Truck, Shield, RotateCcw, Sparkles } from "lucide-react"
=======
import { Star, Heart, MessageCircle, Truck, Shield, RotateCcw, Sparkles } from 'lucide-react'
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
import Link from "next/link"
import Image from "next/image"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { ProductSync } from "@/components/product-sync"
<<<<<<< HEAD
import { ThemeToggle } from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen">
=======

export default function HomePage() {
  return (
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

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Home
              </Link>
<<<<<<< HEAD
              <Link
                href="/shop"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Shop
              </Link>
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
=======
              <Link href="/shop" className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium">
                Shop
              </Link>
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
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                Contact
              </Link>
            </div>

            {/* Mobile Navigation Button */}
            <div className="md:hidden">
              <button className="text-charcoal hover:text-dusty-rose transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

<<<<<<< HEAD
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <WhatsAppButton message="Hi! I'm interested in your beautiful bubble dresses" className="hidden sm:flex">
                Chat Now 💕
              </WhatsAppButton>
            </div>
=======
            <WhatsAppButton
              message="Hi! I'm interested in your beautiful bubble dresses"
              className="hidden sm:flex"
            >
              Chat Now 💕
            </WhatsAppButton>
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          </div>
        </div>
      </nav>

      {/* Hero Section */}
<<<<<<< HEAD
      <section className="relative py-20 lg:py-32 overflow-hidden bg-hero-section">
=======
      <section className="relative py-20 lg:py-32 overflow-hidden">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">✨</div>
        <div className="absolute top-20 right-20 text-dusty-rose/20 text-4xl float-animation">💕</div>
        <div className="absolute bottom-10 left-1/4 text-dusty-rose/20 text-5xl sparkle-animation">🌸</div>
        <div className="absolute bottom-20 right-1/3 text-dusty-rose/20 text-3xl float-animation">🦋</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-7xl font-bold gradient-text font-playfair mb-6 leading-tight">
                Elegant Bubble Dresses
              </h1>
              <p className="text-xl text-charcoal-light font-lato leading-relaxed mb-8">
<<<<<<< HEAD
                Discover our handpicked collection of stunning bubble dresses, crafted for the modern woman who values
                both style and comfort. Each piece tells a story of elegance and grace. ✨
=======
                Discover our handpicked collection of stunning bubble dresses, crafted for the modern woman who values both style and comfort. Each piece tells a story of elegance and grace. ✨
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/shop">
                  <Button size="lg" className="btn-feminine px-8 py-4 text-lg font-medium">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Shop Collection
                  </Button>
                </Link>
                <WhatsAppButton
                  message="Hi! I'd love to learn more about your beautiful bubble dresses"
                  variant="outline"
                  size="lg"
<<<<<<< HEAD
                  className="px-8 py-4 text-lg glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
=======
                  className="px-8 py-4 text-lg"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                >
                  Chat with Us 💬
                </WhatsAppButton>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/elegant-bubble-dress.png"
                  alt="Elegant Bubble Dress"
                  width={500}
                  height={600}
<<<<<<< HEAD
                  className="w-full max-w-md mx-auto rounded-3xl feminine-shadow-xl hover-lift"
                />
              </div>
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-dusty-rose/20 to-transparent rounded-3xl transform rotate-6 scale-105 gentle-glow" />
=======
                  className="w-full max-w-md mx-auto rounded-3xl shadow-2xl hover-lift"
                />
              </div>
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-dusty-rose/20 to-transparent rounded-3xl transform rotate-6 scale-105" />
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
<<<<<<< HEAD
      <section className="py-20 bg-features-section relative">
=======
      <section className="py-20 bg-gradient-to-br from-white/80 to-soft-cream/50 relative">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="absolute inset-0 delicate-dots opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">
              Why Choose Ty Collections? 💖
            </h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              We believe every woman deserves to feel beautiful and confident. Here's what makes us special.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<<<<<<< HEAD
            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
=======
            <Card className="card-feminine hover-lift text-center p-8">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Fast Delivery</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Quick and reliable delivery across Nairobi. Same-day delivery available for orders placed before 2 PM.
                </p>
              </CardContent>
            </Card>

<<<<<<< HEAD
            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
=======
            <Card className="card-feminine hover-lift text-center p-8">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Secure Payment</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Safe and secure pre-payment via M-Pesa. Your order is guaranteed once payment is confirmed.
                </p>
              </CardContent>
            </Card>

<<<<<<< HEAD
            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
=======
            <Card className="card-feminine hover-lift text-center p-8">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                  <RotateCcw className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Easy Returns</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  7-day return policy for unworn items. We want you to be completely satisfied with your purchase.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
<<<<<<< HEAD
      <section className="py-20 bg-products-section relative">
        <div className="absolute inset-0 rose-petals opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">Featured Collection ✨</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto mb-8">
              Handpicked dresses that our customers absolutely love. Each piece is carefully selected for its quality,
              style, and elegance.
            </p>
            <Link href="/gallery">
              <Button
                variant="outline"
                size="lg"
                className="glass-morphism border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-3 bg-transparent"
              >
=======
      <section className="py-20 bg-gradient-to-br from-soft-cream/30 to-white relative">
        <div className="absolute inset-0 rose-petals opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">
              Featured Collection ✨
            </h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto mb-8">
              Handpicked dresses that our customers absolutely love. Each piece is carefully selected for its quality, style, and elegance.
            </p>
            <Link href="/gallery">
              <Button variant="outline" size="lg" className="border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-3">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                View Full Gallery 📸
              </Button>
            </Link>
          </div>

          <ProductSync showFeaturedOnly={true} />

          <div className="text-center mt-12">
            <Link href="/shop">
              <Button size="lg" className="btn-feminine px-8 py-4 text-lg font-medium">
                <Heart className="w-5 h-5 mr-2" />
                Shop All Dresses
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
<<<<<<< HEAD
      <section className="py-20 bg-testimonials-section relative">
=======
      <section className="py-20 bg-gradient-to-br from-white to-dusty-rose/10 relative">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="absolute inset-0 delicate-dots opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">
              What Our Customers Say 💕
            </h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              Real reviews from beautiful women across Nairobi who love their Ty Collections dresses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Amina K.",
                location: "Westlands",
                text: "The black bubble dress I ordered was absolutely perfect! The quality exceeded my expectations and the delivery was so fast. I've already ordered two more dresses!",
<<<<<<< HEAD
                rating: 5,
=======
                rating: 5
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
              },
              {
                name: "Grace M.",
                location: "Karen",
                text: "Ty Collections has the most beautiful dresses! The ordering process was so easy through WhatsApp, and the pre-payment system made me feel secure.",
<<<<<<< HEAD
                rating: 5,
=======
                rating: 5
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
              },
              {
                name: "Sarah N.",
                location: "Kilimani",
                text: "I was hesitant about ordering online, but Ty Collections exceeded all my expectations. The dress fits perfectly and arrived exactly when promised!",
<<<<<<< HEAD
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="card-feminine hover-lift p-6 hover-glow">
=======
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="card-feminine hover-lift p-6">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                <CardContent className="p-0">
                  <div className="flex text-dusty-rose mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
<<<<<<< HEAD
                  <p className="text-charcoal-light font-lato mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mr-3 gentle-glow">
=======
                  <p className="text-charcoal-light font-lato mb-4 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mr-3">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                      <span className="text-white font-semibold font-playfair text-sm">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal font-playfair">{testimonial.name}</h4>
                      <p className="text-charcoal-light text-sm font-lato">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/testimonials">
<<<<<<< HEAD
              <Button
                variant="outline"
                size="lg"
                className="glass-morphism border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-3 bg-transparent"
              >
=======
              <Button variant="outline" size="lg" className="border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-3">
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
                Read More Reviews 💬
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
<<<<<<< HEAD
      <section className="py-20 bg-cta-section relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 text-dusty-rose/20 text-8xl float-animation">💐</div>
        <div className="absolute bottom-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">🌺</div>

=======
      <section className="py-20 bg-gradient-to-br from-dusty-rose/20 via-soft-cream/50 to-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 text-dusty-rose/20 text-8xl float-animation">💐</div>
        <div className="absolute bottom-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">🌺</div>
        
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">
            Ready to Find Your Perfect Dress? ✨
          </h2>
          <p className="text-xl text-charcoal-light font-lato mb-10 leading-relaxed">
<<<<<<< HEAD
            Join hundreds of satisfied customers who trust Ty Collections for their fashion needs. Every dress is a step
            towards feeling more beautiful and confident.
=======
            Join hundreds of satisfied customers who trust Ty Collections for their fashion needs. 
            Every dress is a step towards feeling more beautiful and confident.
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/shop">
              <Button size="lg" className="btn-feminine px-10 py-4 text-lg font-medium">
                <Sparkles className="w-5 h-5 mr-2" />
                Start Shopping
              </Button>
            </Link>
            <WhatsAppButton
              message="Hi! I'm ready to find my perfect bubble dress. Can you help me choose?"
              variant="outline"
              size="lg"
<<<<<<< HEAD
              className="glass-morphism-strong border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-10 py-4 text-lg"
=======
              className="px-10 py-4 text-lg"
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
            >
              Get Personal Help 💕
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I'm interested in your beautiful bubble dresses 💕" />
    </div>
  )
}
