"use client"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Shield, Truck, RotateCcw, Clock } from 'lucide-react'
import Link from "next/link"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"

export default function PoliciesPage() {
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
              <Link href="/testimonials" className="text-charcoal hover:text-dusty-rose transition-colors">
                Reviews
              </Link>
              <Link href="/policies" className="text-dusty-rose font-semibold">
                Policies
              </Link>
              <Link href="/contact" className="text-charcoal hover:text-dusty-rose transition-colors">
                Contact
              </Link>
            </div>
            <WhatsAppButton
              message="Hi! I have questions about your policies and ordering process"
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
          <h1 className="text-4xl lg:text-5xl font-bold text-charcoal font-playfair mb-4">Our Policies</h1>
          <p className="text-xl text-charcoal/80 font-lato">
            Clear, transparent policies to ensure a great shopping experience
          </p>
        </div>
      </section>

      {/* Policies Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Payment Policy */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mr-4">
                    <Shield className="w-6 h-6 text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal font-playfair">Payment Policy</h2>
                </div>
                <div className="space-y-4 text-charcoal/80 font-lato">
                  <p>
                    <strong>Pre-Payment Required:</strong> All orders require secure pre-payment via M-Pesa before
                    shipping. This policy ensures:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>100% guaranteed order fulfillment</li>
                    <li>Faster processing and shipping times</li>
                    <li>Protection for both customers and our business</li>
                    <li>Reduced delivery complications</li>
                  </ul>
                  <p>
                    <strong>Payment Process:</strong> After confirming your order via WhatsApp, we'll provide M-Pesa
                    payment instructions. Your order will be processed immediately upon payment confirmation.
                  </p>
                  <p>
                    <strong>Payment Security:</strong> We use secure M-Pesa transactions and provide payment
                    confirmations for all orders.
                  </p>
                </div>
                <div className="mt-6">
                  <WhatsAppButton
                    message="Hi! I'd like to know more about your secure payment process"
                    className="bg-green-500 hover:bg-green-600 text-white"
                  >
                    Ask About Payment Security
                  </WhatsAppButton>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Policy */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mr-4">
                    <Truck className="w-6 h-6 text-blue-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal font-playfair">Delivery Policy</h2>
                </div>
                <div className="space-y-4 text-charcoal/80 font-lato">
                  <p>
                    <strong>Delivery Area:</strong> We deliver within Nairobi and its environs.
                  </p>
                  <p>
                    <strong>Delivery Fees:</strong> Starting from KES 100 within Nairobi, with exact costs depending on
                    your specific location. Delivery fees will be confirmed before payment.
                  </p>
                  <p>
                    <strong>Delivery Timeframes:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Same-day delivery: Orders confirmed and paid before 2:00 PM</li>
                    <li>Next-day delivery: Orders confirmed and paid after 2:00 PM</li>
                    <li>Weekend deliveries available (Saturday only)</li>
                  </ul>
                  <p>
                    <strong>Delivery Confirmation:</strong> You'll receive tracking information and delivery updates via
                    WhatsApp.
                  </p>
                  <p>
                    <strong>Delivery Guarantee:</strong> We guarantee on-time delivery within the confirmed timeframe or
                    provide full communication about any delays.
                  </p>
                </div>
                <div className="mt-6">
                  <WhatsAppButton
                    message="Hi! I'd like to check delivery options and costs for my specific location"
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    Check Delivery to My Area
                  </WhatsAppButton>
                </div>
              </CardContent>
            </Card>

            {/* Return Policy */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mr-4">
                    <RotateCcw className="w-6 h-6 text-orange-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal font-playfair">Return Policy</h2>
                </div>
                <div className="space-y-4 text-charcoal/80 font-lato">
                  <p>
                    <strong>Return Window:</strong> Returns are accepted within 7 days of delivery.
                  </p>
                  <p>
                    <strong>Return Conditions:</strong> Items must be:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Unworn and in original condition</li>
                    <li>With all original tags attached</li>
                    <li>In original packaging (if applicable)</li>
                    <li>Free from any damage, stains, or alterations</li>
                  </ul>
                  <p>
                    <strong>Return Process:</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>Contact us via WhatsApp within 24 hours of delivery to initiate a return</li>
                    <li>Provide your order details and reason for return</li>
                    <li>We'll provide return instructions and arrange pickup</li>
                    <li>Refund will be processed within 3-5 business days after we receive and inspect the item</li>
                  </ol>
                  <p>
                    <strong>Return Costs:</strong> Return shipping costs are the responsibility of the customer unless
                    the item was damaged or incorrect.
                  </p>
                  <p>
                    <strong>Refund Method:</strong> Refunds will be processed via M-Pesa to the original payment method.
                  </p>
                  <p>
                    <strong>Non-Returnable Items:</strong> Items that have been worn, damaged, or altered cannot be
                    returned for hygiene and quality reasons.
                  </p>
                </div>
                <div className="mt-6">
                  <WhatsAppButton
                    message="Hi! I need to initiate a return for my recent order. Can you help me with the process?"
                    className="bg-orange-500 hover:bg-orange-600 text-white"
                  >
                    Start Return Process
                  </WhatsAppButton>
                </div>
              </CardContent>
            </Card>

            {/* Order Fulfillment Guarantee */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mr-4">
                    <Clock className="w-6 h-6 text-purple-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-charcoal font-playfair">Order Fulfillment Guarantee</h2>
                </div>
                <div className="space-y-4 text-charcoal/80 font-lato">
                  <p>
                    <strong>Our Promise:</strong> We guarantee 100% order fulfillment for all confirmed and paid orders.
                  </p>
                  <p>
                    <strong>What This Means:</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Every paid order will be fulfilled and delivered</li>
                    <li>Orders will be delivered within the promised timeframe</li>
                    <li>Quality inspection before shipping ensures you receive exactly what you ordered</li>
                    <li>Full communication throughout the process</li>
                  </ul>
                  <p>
                    <strong>Order Tracking:</strong> You'll receive regular updates about your order status via
                    WhatsApp, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Payment confirmation</li>
                    <li>Order processing updates</li>
                    <li>Shipping notification with tracking details</li>
                    <li>Delivery confirmation</li>
                  </ul>
                  <p>
                    <strong>Issue Resolution:</strong> In the rare event of any issues, we commit to immediate
                    resolution and full customer satisfaction.
                  </p>
                </div>
                <div className="mt-6">
                  <WhatsAppButton
                    message="Hi! I'd like to know more about your order fulfillment process and guarantees"
                    className="bg-purple-500 hover:bg-purple-600 text-white"
                  >
                    Learn About Our Guarantees
                  </WhatsAppButton>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-dusty-rose/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-charcoal font-playfair mb-4">Questions About Our Policies?</h2>
          <p className="text-lg text-charcoal/70 font-lato mb-8">
            We're here to help clarify any questions you might have about our policies or ordering process.
          </p>
          <WhatsAppButton
            message="Hi! I have questions about your policies and would like to speak with someone"
            className="bg-dusty-rose hover:bg-dusty-rose/90 text-white px-8 py-3"
            size="lg"
          >
            Chat with Customer Service
          </WhatsAppButton>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp message="Hi! I have questions about your policies and ordering process" />
    </div>
  )
}
