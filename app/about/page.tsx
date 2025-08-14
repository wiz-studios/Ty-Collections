"use client"

import { Heart, Star, Users, Award, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { ThemeToggle } from "@/components/theme-toggle"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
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
              <Link
                href="/gallery"
                className="text-charcoal hover:text-dusty-rose transition-colors font-lato font-medium"
              >
                Gallery
              </Link>
              <Link href="/about" className="text-dusty-rose font-semibold font-lato flex items-center gap-1">
                About <Sparkles className="w-4 h-4" />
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
              <WhatsAppButton message="Hi! I'd love to know more about Ty Collections" className="hidden sm:flex">
                Chat Now 💕
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-hero-section py-20 relative overflow-hidden">
        <div className="absolute top-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">💖</div>
        <div className="absolute top-20 right-20 text-dusty-rose/20 text-4xl float-animation">✨</div>
        <div className="absolute bottom-10 left-1/4 text-dusty-rose/20 text-5xl sparkle-animation">🌸</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-6xl font-bold gradient-text font-playfair mb-6 leading-tight">
                Our Story
              </h1>
              <p className="text-xl text-charcoal-light font-lato leading-relaxed mb-8">
                Ty Collections was born from a passion for making every woman feel beautiful and confident. We believe
                that fashion should be accessible, elegant, and empowering. 💕
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/shop">
                  <button className="btn-feminine px-8 py-4 text-lg font-medium">
                    <Heart className="w-5 h-5 mr-2" />
                    Shop Our Collection
                  </button>
                </Link>
                <WhatsAppButton
                  message="Hi! I'd love to learn more about your story and mission"
                  variant="outline"
                  size="lg"
                  className="glass-morphism border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-4 text-lg"
                >
                  Chat with Us 💬
                </WhatsAppButton>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/elegant-bubble-dress.png"
                  alt="About Ty Collections"
                  width={500}
                  height={600}
                  className="w-full max-w-md mx-auto rounded-3xl feminine-shadow-xl hover-lift"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-dusty-rose/20 to-transparent rounded-3xl transform rotate-6 scale-105 gentle-glow" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-features-section relative">
        <div className="absolute inset-0 delicate-dots opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">Our Mission 🌟</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              To provide beautiful, high-quality bubble dresses that make every woman feel confident, elegant, and
              empowered in her own skin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Quality First</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Every dress is carefully selected and inspected to ensure the highest quality standards for our
                  customers.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Customer Focused</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Your satisfaction is our priority. We provide personalized service and support throughout your
                  shopping journey.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Excellence</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  We strive for excellence in everything we do, from product selection to customer service and delivery.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-products-section relative">
        <div className="absolute inset-0 rose-petals opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">What We Stand For 💖</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              Our values guide everything we do and shape the experience we create for our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center flex-shrink-0 gentle-glow">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Empowerment</h3>
                  <p className="text-charcoal-light font-lato">
                    We believe fashion should empower women to feel confident and beautiful in their own unique way.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center flex-shrink-0 gentle-glow">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Accessibility</h3>
                  <p className="text-charcoal-light font-lato">
                    Beautiful fashion should be accessible to everyone. We offer quality dresses at affordable prices.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center flex-shrink-0 gentle-glow">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Community</h3>
                  <p className="text-charcoal-light font-lato">
                    We're building a community of confident women who support and inspire each other.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center flex-shrink-0 gentle-glow">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Trust</h3>
                  <p className="text-charcoal-light font-lato">
                    We build trust through transparency, reliability, and consistent quality in everything we do.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/dusty-rose-bubble-dress.png"
                  alt="Our Values"
                  width={500}
                  height={600}
                  className="w-full max-w-md mx-auto rounded-3xl feminine-shadow-xl hover-lift"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-dusty-rose/20 to-transparent rounded-3xl transform -rotate-6 scale-105 gentle-glow" />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-testimonials-section relative">
        <div className="absolute inset-0 delicate-dots opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">Meet Our Team 👥</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              The passionate people behind Ty Collections who work tirelessly to bring you the best fashion experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-20 h-20 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
                  <span className="text-2xl font-bold text-white font-playfair">T</span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Ty - Founder</h3>
                <p className="text-dusty-rose font-lato mb-4">Fashion Curator & Visionary</p>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  The creative mind behind Ty Collections, passionate about making every woman feel beautiful and
                  confident through fashion.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-20 h-20 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
                  <span className="text-2xl font-bold text-white font-playfair">S</span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Sarah - Stylist</h3>
                <p className="text-dusty-rose font-lato mb-4">Personal Shopping Expert</p>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Our styling expert who helps customers find their perfect dress and provides personalized fashion
                  advice.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-8 hover-glow">
              <CardContent className="p-0">
                <div className="w-20 h-20 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-6 feminine-shadow gentle-glow">
                  <span className="text-2xl font-bold text-white font-playfair">M</span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Mary - Operations</h3>
                <p className="text-dusty-rose font-lato mb-4">Customer Experience Manager</p>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Ensures every order is processed smoothly and every customer receives exceptional service from start
                  to finish.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-cta-section relative overflow-hidden">
        <div className="absolute top-10 right-10 text-dusty-rose/20 text-8xl float-animation">💐</div>
        <div className="absolute bottom-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">🌺</div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">
            Ready to Join Our Community? ✨
          </h2>
          <p className="text-xl text-charcoal-light font-lato mb-10 leading-relaxed">
            Become part of the Ty Collections family and discover your perfect style. We're here to help you feel
            beautiful and confident every day.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/shop">
              <button className="btn-feminine px-10 py-4 text-lg font-medium">
                <Sparkles className="w-5 h-5 mr-2" />
                Start Shopping
              </button>
            </Link>
            <WhatsAppButton
              message="Hi! I'd love to learn more about Ty Collections and how you can help me find my perfect style"
              variant="outline"
              size="lg"
              className="glass-morphism-strong border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-10 py-4 text-lg"
            >
              Get Personal Help 💕
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I'd love to know more about Ty Collections and your story 💕" />
    </div>
  )
}
