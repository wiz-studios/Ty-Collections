"use client"

import { MapPin, Mail, Clock, MessageCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { ThemeToggle } from "@/components/theme-toggle"

export default function ContactPage() {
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
              <Link href="/contact" className="text-dusty-rose font-semibold font-lato flex items-center gap-1">
                Contact <Sparkles className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <WhatsAppButton message="Hi! I'd like to get in touch with you" className="hidden sm:flex">
                Chat Now 💕
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-hero-section py-20 relative overflow-hidden">
        <div className="absolute top-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">📞</div>
        <div className="absolute top-20 right-20 text-dusty-rose/20 text-4xl float-animation">💌</div>
        <div className="absolute bottom-10 left-1/4 text-dusty-rose/20 text-5xl sparkle-animation">💕</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold gradient-text font-playfair mb-6">Get In Touch</h1>
          <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto mb-8 leading-relaxed">
            We'd love to hear from you! Whether you have questions about our dresses, need styling advice, or want to
            share feedback, we're here to help. 💖
          </p>
          <WhatsAppButton
            message="Hi! I'd like to get in touch with you about your dresses"
            size="lg"
            className="px-8 py-3"
          >
            Chat with Us Now 💬
          </WhatsAppButton>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-features-section relative">
        <div className="absolute inset-0 delicate-dots opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">Contact Information 📍</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              Multiple ways to reach us. Choose what works best for you!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="card-feminine hover-lift text-center p-6 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-4 feminine-shadow gentle-glow">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">WhatsApp</h3>
                <p className="text-charcoal-light font-lato text-sm mb-4">Fastest way to reach us</p>
                <WhatsAppButton message="Hi! I'd like to get in touch" size="sm" className="w-full">
                  Chat Now
                </WhatsAppButton>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-6 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-4 feminine-shadow gentle-glow">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Email</h3>
                <p className="text-charcoal-light font-lato text-sm mb-4">For detailed inquiries</p>
                <a
                  href="mailto:hello@tycollections.co.ke"
                  className="text-dusty-rose hover:text-dusty-rose-dark font-lato text-sm"
                >
                  hello@tycollections.co.ke
                </a>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-6 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-4 feminine-shadow gentle-glow">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Location</h3>
                <p className="text-charcoal-light font-lato text-sm mb-4">We deliver across Nairobi</p>
                <p className="text-dusty-rose font-lato text-sm">Nairobi, Kenya</p>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift text-center p-6 hover-glow">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-4 feminine-shadow gentle-glow">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Hours</h3>
                <p className="text-charcoal-light font-lato text-sm mb-4">We're here when you need us</p>
                <p className="text-dusty-rose font-lato text-sm">Mon-Sat: 8AM-8PM</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-products-section relative">
        <div className="absolute inset-0 rose-petals opacity-20" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">Send Us a Message 💌</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              Fill out the form below and we'll get back to you as soon as possible. For faster response, use WhatsApp!
            </p>
          </div>

          <Card className="card-feminine p-8 hover-glow">
            <CardContent className="p-0">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-charcoal font-playfair mb-2">
                      Your Name *
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      className="input-feminine"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-charcoal font-playfair mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="input-feminine"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-charcoal font-playfair mb-2">
                    Phone Number
                  </label>
                  <Input id="phone" type="tel" placeholder="+254 700 000 000" className="input-feminine" />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-charcoal font-playfair mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    type="text"
                    placeholder="What's this about?"
                    className="input-feminine"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal font-playfair mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="input-feminine resize-none"
                    required
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" className="btn-feminine flex-1 py-3 text-lg font-medium">
                    Send Message 💕
                  </Button>
                  <WhatsAppButton
                    message="Hi! I'd prefer to chat on WhatsApp instead of using the contact form"
                    variant="outline"
                    className="glass-morphism border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white flex-1 py-3"
                  >
                    Chat on WhatsApp 💬
                  </WhatsAppButton>
                </div>

                <p className="text-sm text-charcoal-light text-center font-lato">
                  * Required fields. We typically respond within 24 hours.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-testimonials-section relative">
        <div className="absolute inset-0 delicate-dots opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">Quick Questions? 💭</h2>
            <p className="text-xl text-charcoal-light font-lato max-w-3xl mx-auto">
              Here are answers to some of the most common questions we receive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="card-feminine p-6 hover-lift hover-glow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-3">How do I place an order?</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  Simply click any "Order via WhatsApp" button on our products, and we'll guide you through the secure
                  pre-payment process before shipping your dress.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine p-6 hover-lift hover-glow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-3">
                  What payment methods do you accept?
                </h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  We require secure pre-payment via M-Pesa before shipping. This ensures your order is guaranteed and
                  protects both you and us.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine p-6 hover-lift hover-glow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-3">How long does delivery take?</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  We offer same-day or next-day delivery within Nairobi after payment confirmation, depending on your
                  location and order time.
                </p>
              </CardContent>
            </Card>

            <Card className="card-feminine p-6 hover-lift hover-glow">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-3">What is your return policy?</h3>
                <p className="text-charcoal-light font-lato leading-relaxed">
                  We accept returns within 7 days of delivery for unworn items in original condition with tags. Contact
                  us within 24 hours of delivery to initiate a return.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <WhatsAppButton
              message="Hi! I have a question that's not covered in your FAQ section"
              size="lg"
              className="px-8 py-3"
            >
              Ask Us Anything 💬
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-cta-section relative overflow-hidden">
        <div className="absolute top-10 right-10 text-dusty-rose/20 text-8xl float-animation">💐</div>
        <div className="absolute bottom-10 left-10 text-dusty-rose/20 text-6xl sparkle-animation">🌺</div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text font-playfair mb-6">
            Ready to Find Your Perfect Dress? ✨
          </h2>
          <p className="text-xl text-charcoal-light font-lato mb-10 leading-relaxed">
            Don't wait! Chat with us now and discover the bubble dress that's perfect for you. We're here to help you
            look and feel amazing.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/shop">
              <Button className="btn-feminine px-10 py-4 text-lg font-medium">
                <Sparkles className="w-5 h-5 mr-2" />
                Browse Collection
              </Button>
            </Link>
            <WhatsAppButton
              message="Hi! I'm ready to find my perfect bubble dress. Can you help me choose?"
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
      <FloatingWhatsApp message="Hi! I have a question about Ty Collections 💕" />
    </div>
  )
}
