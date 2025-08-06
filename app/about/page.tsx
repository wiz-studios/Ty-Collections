"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Heart, Star, Users } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
  const whatsappNumber = "254719267759"

  const createWhatsAppLink = (message: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-2xl font-bold text-charcoal font-playfair">Ty Collections</h1>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-charcoal hover:text-dusty-rose transition-colors">
                Home
              </Link>
              <Link href="/shop" className="text-charcoal hover:text-dusty-rose transition-colors">
                Shop
              </Link>
              <Link href="/gallery" className="text-charcoal hover:text-dusty-rose transition-colors">
                Gallery
              </Link>
              <Link href="/about" className="text-dusty-rose font-semibold">
                About
              </Link>
              <Link href="/testimonials" className="text-charcoal hover:text-dusty-rose transition-colors">
                Reviews
              </Link>
              <Link href="/policies" className="text-charcoal hover:text-dusty-rose transition-colors">
                Policies
              </Link>
              <Link href="/contact" className="text-charcoal hover:text-dusty-rose transition-colors">
                Contact
              </Link>
            </div>
            <Button
              className="bg-dusty-rose hover:bg-dusty-rose/90 text-white"
              onClick={() =>
                window.open(createWhatsAppLink("Hi! I'd like to know more about your bubble dresses"), "_blank")
              }
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat Now
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dusty-rose/10 to-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-charcoal font-playfair mb-6">About Ty Collections</h1>
              <p className="text-xl text-charcoal/80 font-lato leading-relaxed">
                We believe every woman deserves to feel beautiful without breaking the bank. Our journey began with a
                simple mission: to make elegant, stylish bubble dresses accessible to every woman in Nairobi.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=400"
                alt="About Ty Collections"
                width={400}
                height={500}
                className="rounded-lg shadow-2xl mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-charcoal font-playfair mb-6">Our Story</h2>
            <div className="prose prose-lg mx-auto text-charcoal/80 font-lato">
              <p className="mb-6">
                Ty Collections is a Nairobi-based boutique offering affordable, stylish bubble dresses for modern women.
                We believe every woman deserves to feel beautiful without breaking the bank. Our dresses are handpicked
                and delivered with love across Nairobi.
              </p>
              <p className="mb-6">
                What started as a passion for fashion has grown into a trusted name in Nairobi's fashion scene. We
                specialize in bubble dresses because we believe in their unique ability to combine comfort, elegance,
                and versatility - perfect for the modern Kenyan woman.
              </p>
              <p>
                Every dress in our collection is carefully selected for quality, style, and affordability. We're not
                just selling dresses; we're helping women express their unique style and confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-dusty-rose/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-charcoal font-playfair mb-4">What We Stand For</h2>
            <p className="text-lg text-charcoal/70 font-lato max-w-2xl mx-auto">
              Our values guide everything we do, from selecting our dresses to serving our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-dusty-rose" />
              </div>
              <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Quality & Care</h3>
              <p className="text-charcoal/70 font-lato">
                Every dress is handpicked for quality and style. We care about every detail because we care about you.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-dusty-rose" />
              </div>
              <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Affordable Elegance</h3>
              <p className="text-charcoal/70 font-lato">
                Beautiful shouldn't be expensive. We make elegant fashion accessible to every woman in Nairobi.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-dusty-rose" />
              </div>
              <h3 className="text-xl font-semibold text-charcoal font-playfair mb-4">Personal Service</h3>
              <p className="text-charcoal/70 font-lato">
                We're here for you every step of the way. From selection to delivery, your satisfaction is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-charcoal font-playfair mb-6">
                Why Choose Ty Collections?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-dusty-rose rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Curated Collection</h3>
                    <p className="text-charcoal/70 font-lato">
                      Every dress is carefully selected for style, quality, and versatility.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-dusty-rose rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Fast Delivery</h3>
                    <p className="text-charcoal/70 font-lato">
                      Quick and reliable delivery across Nairobi with affordable rates.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-dusty-rose rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Easy Ordering</h3>
                    <p className="text-charcoal/70 font-lato">
                      Simple WhatsApp ordering - no complicated processes or accounts needed.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-dusty-rose rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Personal Touch</h3>
                    <p className="text-charcoal/70 font-lato">
                      We're always here to help you find the perfect dress for any occasion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=400"
                alt="Happy customer in bubble dress"
                width={400}
                height={500}
                className="rounded-lg shadow-2xl mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-dusty-rose/10 to-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-charcoal font-playfair mb-6">
            Ready to Find Your Perfect Dress?
          </h2>
          <p className="text-xl text-charcoal/80 font-lato mb-8">
            Join hundreds of satisfied customers who trust Ty Collections for their fashion needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg" className="bg-dusty-rose hover:bg-dusty-rose/90 text-white px-8 py-3">
                Browse Collection
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-3 bg-transparent"
              onClick={() =>
                window.open(
                  createWhatsAppLink("Hi! I'd love to learn more about Ty Collections and your bubble dresses"),
                  "_blank",
                )
              }
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat with Us
            </Button>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg"
          onClick={() =>
            window.open(
              createWhatsAppLink("Hi! I just read about Ty Collections and I'm interested in your bubble dresses"),
              "_blank",
            )
          }
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
