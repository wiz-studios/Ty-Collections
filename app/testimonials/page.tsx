"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ArrowLeft, Quote } from 'lucide-react'
import Link from "next/link"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"

const testimonials = [
  {
    id: 1,
    name: "Amina K.",
    location: "Westlands, Nairobi",
    rating: 5,
    text: "The black bubble dress I ordered was absolutely perfect! The quality exceeded my expectations and the delivery was so fast. The pre-payment system made me feel secure about my order. I've already ordered two more dresses!",
    product: "Classic Black Bubble Dress",
    date: "December 2024",
  },
  {
    id: 2,
    name: "Grace M.",
    location: "Karen, Nairobi",
    rating: 5,
    text: "Ty Collections has the most beautiful dresses! The ordering process was so easy through WhatsApp, and the pre-payment system made me feel secure. The delivery was exactly on time as promised. Highly recommend!",
    product: "Dusty Rose Bubble Dress",
    date: "December 2024",
  },
  {
    id: 3,
    name: "Sarah N.",
    location: "Kilimani, Nairobi",
    rating: 5,
    text: "I was hesitant about ordering online, but Ty Collections exceeded all my expectations. The dress fits perfectly and arrived exactly when promised. The customer service was exceptional throughout the process!",
    product: "Navy Blue Bubble Dress",
    date: "November 2024",
  },
  {
    id: 4,
    name: "Faith W.",
    location: "Parklands, Nairobi",
    rating: 5,
    text: "Amazing quality and service! I ordered three dresses for a wedding event and got a great bulk discount. All dresses arrived perfectly packaged and exactly as described. Will definitely order again!",
    product: "Multiple Dresses",
    date: "November 2024",
  },
  {
    id: 5,
    name: "Mary J.",
    location: "South B, Nairobi",
    rating: 5,
    text: "The emerald green dress is stunning! I received so many compliments when I wore it. The delivery was super fast - ordered in the morning and received it the same evening. Excellent service!",
    product: "Emerald Green Bubble Dress",
    date: "November 2024",
  },
  {
    id: 6,
    name: "Catherine L.",
    location: "Lavington, Nairobi",
    rating: 5,
    text: "I love how easy it is to order through WhatsApp. The team is very responsive and helpful. The dress quality is top-notch and the pre-payment system gives me confidence in the business. Highly recommended!",
    product: "Burgundy Bubble Dress",
    date: "October 2024",
  },
  {
    id: 7,
    name: "Joyce K.",
    location: "Kasarani, Nairobi",
    rating: 5,
    text: "Best online shopping experience I've had in Nairobi! The cream bubble dress is exactly what I wanted. Delivery was prompt and the packaging was beautiful. The return policy also gives me peace of mind.",
    product: "Cream Bubble Dress",
    date: "October 2024",
  },
  {
    id: 8,
    name: "Rose M.",
    location: "Embakasi, Nairobi",
    rating: 5,
    text: "Ty Collections is now my go-to for dresses! The quality is consistent, prices are fair, and the service is outstanding. I've ordered 4 dresses so far and each experience has been perfect.",
    product: "Multiple Dresses",
    date: "October 2024",
  },
  {
    id: 9,
    name: "Linda A.",
    location: "Kileleshwa, Nairobi",
    rating: 5,
    text: "The royal purple dress made me feel like a queen! Perfect fit, beautiful color, and arrived exactly when promised. The pre-payment process was smooth and secure. Thank you Ty Collections!",
    product: "Royal Purple Bubble Dress",
    date: "September 2024",
  },
]

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <h1 className="text-2xl font-bold text-charcoal font-playfair hover:text-dusty-rose transition-colors">
                  Ty Collections
                </h1>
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
              <Link href="/testimonials" className="text-dusty-rose font-semibold">
                Reviews
              </Link>
              <Link href="/policies" className="text-charcoal hover:text-dusty-rose transition-colors">
                Policies
              </Link>
              <Link href="/contact" className="text-charcoal hover:text-dusty-rose transition-colors">
                Contact
              </Link>
            </div>
            <WhatsAppButton
              message="Hi! I'd like to share my experience or ask about your dresses"
              className="bg-dusty-rose hover:bg-dusty-rose/90 text-white hidden sm:flex"
            >
              Chat Now
            </WhatsAppButton>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-dusty-rose/10 to-cream py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link href="/" className="flex items-center text-dusty-rose hover:text-dusty-rose/80 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Link>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-charcoal font-playfair mb-4">Customer Testimonials</h1>
          <p className="text-xl text-charcoal/80 font-lato">Real reviews from our satisfied customers across Nairobi</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl font-bold text-dusty-rose font-playfair mb-2">500+</div>
              <p className="text-charcoal/70 font-lato">Happy Customers</p>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-dusty-rose font-playfair mb-2">4.9/5</div>
              <p className="text-charcoal/70 font-lato">Average Rating</p>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-dusty-rose font-playfair mb-2">100%</div>
              <p className="text-charcoal/70 font-lato">Order Fulfillment</p>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-dusty-rose font-playfair mb-2">98%</div>
              <p className="text-charcoal/70 font-lato">Would Recommend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-dusty-rose/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-charcoal font-playfair mb-4">What Our Customers Say</h2>
            <p className="text-lg text-charcoal/70 font-lato max-w-2xl mx-auto">
              Read genuine reviews from women across Nairobi who love their Ty Collections dresses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-dusty-rose">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-dusty-rose/30" />
                  </div>

                  <p className="text-charcoal/80 font-lato mb-6 italic leading-relaxed">"{testimonial.text}"</p>

                  <div className="border-t pt-4">
                    <div className="flex items-center mb-2">
                      <div className="w-12 h-12 bg-dusty-rose/20 rounded-full flex items-center justify-center mr-4">
                        <span className="text-dusty-rose font-semibold font-playfair">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-charcoal font-playfair">{testimonial.name}</h4>
                        <p className="text-charcoal/60 text-sm font-lato">{testimonial.location}</p>
                      </div>
                    </div>
                    <div className="text-xs text-charcoal/50 font-lato">
                      <p>Purchased: {testimonial.product}</p>
                      <p>{testimonial.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-charcoal font-playfair mb-6">Ready to Join Our Happy Customers?</h2>
          <p className="text-xl text-charcoal/80 font-lato mb-8">
            Experience the quality and service that our customers rave about. Order your perfect bubble dress today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg" className="bg-dusty-rose hover:bg-dusty-rose/90 text-white px-8 py-3">
                Shop Our Collection
              </Button>
            </Link>
            <WhatsAppButton
              message="Hi! I've read the testimonials and I'm interested in ordering a bubble dress. Can you help me choose?"
              variant="outline"
              className="border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white px-8 py-3 bg-transparent"
              size="lg"
            >
              Start Your Order
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Share Your Experience */}
      <section className="py-16 bg-dusty-rose/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-charcoal font-playfair mb-4">Share Your Experience</h2>
          <p className="text-lg text-charcoal/70 font-lato mb-8">
            Already a customer? We'd love to hear about your experience with Ty Collections!
          </p>
          <WhatsAppButton
            message="Hi! I'd like to share my experience with Ty Collections and leave a review"
            className="bg-dusty-rose hover:bg-dusty-rose/90 text-white px-8 py-3"
            size="lg"
          >
            Share Your Review
          </WhatsAppButton>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I've read the testimonials and I'm interested in ordering" />
    </div>
  )
}
