"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Phone, Clock, MapPin, Instagram, Facebook } from 'lucide-react'
import Link from "next/link"

export default function ContactPage() {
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
              <Link href="/about" className="text-charcoal hover:text-dusty-rose transition-colors">
                About
              </Link>
              <Link href="/testimonials" className="text-charcoal hover:text-dusty-rose transition-colors">
                Reviews
              </Link>
              <Link href="/policies" className="text-charcoal hover:text-dusty-rose transition-colors">
                Policies
              </Link>
              <Link href="/contact" className="text-dusty-rose font-semibold">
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-charcoal font-playfair mb-6">Get in Touch</h1>
          <p className="text-xl text-charcoal/80 font-lato">
            We're here to help you find the perfect bubble dress. Reach out to us anytime!
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* WhatsApp */}
            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">WhatsApp</h3>
                <p className="text-charcoal/70 font-lato mb-4">Chat with us instantly</p>
                <Button
                  className="bg-green-500 hover:bg-green-600 text-white w-full"
                  onClick={() =>
                    window.open(createWhatsAppLink("Hi! I'd like to get in touch with Ty Collections"), "_blank")
                  }
                >
                  Start Chat
                </Button>
              </CardContent>
            </Card>

            {/* Phone */}
            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-dusty-rose" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Phone</h3>
                <p className="text-charcoal/70 font-lato mb-4">Call us directly</p>
                <a href="tel:+254719267759" className="block w-full">
                  <Button
                    variant="outline"
                    className="border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white w-full bg-transparent"
                  >
                    +254 719 267 759
                  </Button>
                </a>
              </CardContent>
            </Card>

            {/* Instagram */}
            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Instagram className="w-8 h-8 text-pink-500" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Instagram</h3>
                <p className="text-charcoal/70 font-lato mb-4">Follow our latest styles</p>
                <Button
                  variant="outline"
                  className="border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white w-full bg-transparent"
                >
                  Follow Us
                </Button>
              </CardContent>
            </Card>

            {/* Facebook */}
            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Facebook className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-charcoal font-playfair mb-2">Facebook</h3>
                <p className="text-charcoal/70 font-lato mb-4">Join our community</p>
                <Button
                  variant="outline"
                  className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white w-full bg-transparent"
                >
                  Like Page
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Hours & Delivery Info */}
      <section className="py-20 bg-dusty-rose/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Business Hours */}
            <Card className="p-8 border-0 shadow-md">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-dusty-rose/20 rounded-full flex items-center justify-center mr-4">
                    <Clock className="w-6 h-6 text-dusty-rose" />
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal font-playfair">Business Hours</h2>
                </div>
                <div className="space-y-3 font-lato">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-charcoal">Monday - Friday</span>
                    <span className="text-charcoal/70">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-charcoal">Saturday</span>
                    <span className="text-charcoal/70">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-charcoal">Sunday</span>
                    <span className="text-charcoal/70">Closed</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-dusty-rose/10 rounded-lg">
                  <p className="text-sm text-charcoal/70 font-lato">
                    <strong>Note:</strong> We respond to WhatsApp messages within business hours. Messages sent outside
                    these hours will be answered the next business day.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Information */}
            <Card className="p-8 border-0 shadow-md">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-dusty-rose/20 rounded-full flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-dusty-rose" />
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal font-playfair">Delivery & Payment Info</h2>
                </div>
                <div className="space-y-4 font-lato">
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">Delivery Area</h3>
                    <p className="text-charcoal/70">We deliver within Nairobi and its environs</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">Delivery Fee</h3>
                    <p className="text-charcoal/70">From KES 100 depending on your location within Nairobi</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">Payment Method</h3>
                    <p className="text-charcoal/70">Secure pre-payment via M-Pesa before shipping</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">Delivery Time</h3>
                    <p className="text-charcoal/70">
                      Same day or next day delivery available after payment confirmation
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <Button
                    className="w-full bg-dusty-rose hover:bg-dusty-rose/90 text-white"
                    onClick={() =>
                      window.open(
                        createWhatsAppLink(
                          "Hi! I'd like to know more about delivery costs and payment process for my area",
                        ),
                        "_blank",
                      )
                    }
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Check Delivery & Payment Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-charcoal font-playfair mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-charcoal/70 font-lato">
              Quick answers to common questions about ordering and delivery
            </p>
          </div>

          <div className="space-y-6">
            <Card className="p-6 border-0 shadow-sm">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">How do I place an order?</h3>
                <p className="text-charcoal/70 font-lato">
                  Click the "Order via WhatsApp" button on any product to start your order. We'll guide you through the
                  secure pre-payment process before shipping.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-charcoal/70 font-lato">
                  We require secure pre-payment via M-Pesa before shipping. This ensures your order is guaranteed and
                  protects both you and us.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">How long does delivery take?</h3>
                <p className="text-charcoal/70 font-lato">
                  We offer same-day or next-day delivery within Nairobi after payment confirmation, depending on your
                  location and order time.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">What is your return policy?</h3>
                <p className="text-charcoal/70 font-lato">
                  We accept returns within 7 days of delivery for unworn items in original condition with tags. Contact
                  us within 24 hours of delivery to initiate a return. Return shipping costs apply.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">How much does delivery cost?</h3>
                <p className="text-charcoal/70 font-lato">
                  Delivery starts from KES 100 within Nairobi, with the exact cost depending on your specific location.
                  We'll confirm the delivery fee before you complete your payment.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <CardContent className="p-0">
                <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">Is pre-payment safe?</h3>
                <p className="text-charcoal/70 font-lato">
                  Yes! Our pre-payment system is secure and guarantees your order will be fulfilled. We have a 100%
                  order fulfillment rate and provide tracking information once your order ships.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-dusty-rose/10 to-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-charcoal font-playfair mb-6">Ready to Order Your Perfect Dress?</h2>
          <p className="text-xl text-charcoal/80 font-lato mb-8">
            Don't wait! Chat with us now and find the bubble dress that's perfect for you.
          </p>
          <Button
            size="lg"
            className="bg-dusty-rose hover:bg-dusty-rose/90 text-white px-8 py-3"
            onClick={() =>
              window.open(
                createWhatsAppLink("Hi! I'm ready to order a bubble dress. Can you help me choose?"),
                "_blank",
              )
            }
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Start Shopping Now
          </Button>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg"
          onClick={() => window.open(createWhatsAppLink("Hi! I have a question about Ty Collections"), "_blank")}
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
