"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Upload, ImageIcon, Check } from "lucide-react"

export function ImageUploadGuide() {
  return (
    <Card className="max-w-4xl mx-auto">
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold text-charcoal font-playfair mb-6">How to Upload Your Dress Images</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-dusty-rose/5 rounded-lg">
            <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-8 h-8 text-dusty-rose" />
            </div>
            <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">1. Prepare Images</h3>
            <ul className="text-sm text-charcoal/70 font-lato text-left space-y-1">
              <li>• Take high-quality photos</li>
              <li>• Use good lighting</li>
              <li>• 300x400px recommended</li>
              <li>• JPG or PNG format</li>
            </ul>
          </div>

          <div className="text-center p-6 bg-dusty-rose/5 rounded-lg">
            <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-dusty-rose" />
            </div>
            <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">2. Upload to /public</h3>
            <ul className="text-sm text-charcoal/70 font-lato text-left space-y-1">
              <li>• Create /public/dresses folder</li>
              <li>• Upload your images there</li>
              <li>• Use descriptive names</li>
              <li>• No spaces in filenames</li>
            </ul>
          </div>

          <div className="text-center p-6 bg-dusty-rose/5 rounded-lg">
            <div className="w-16 h-16 bg-dusty-rose/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-dusty-rose" />
            </div>
            <h3 className="text-lg font-semibold text-charcoal font-playfair mb-2">3. Update Code</h3>
            <ul className="text-sm text-charcoal/70 font-lato text-left space-y-1">
              <li>• Edit lib/products.ts</li>
              <li>• Update image paths</li>
              <li>• Add product details</li>
              <li>• Test the website</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 p-6 bg-yellow-50 rounded-lg border border-yellow-200">
          <h4 className="font-semibold text-charcoal mb-2">📁 Folder Structure Example:</h4>
          <pre className="text-sm text-charcoal/70 font-mono">
            {`public/
  dresses/
    black-bubble-dress.jpg
    dusty-rose-bubble-dress.jpg
    navy-blue-bubble-dress.jpg
    emerald-green-bubble-dress.jpg
    ...`}
          </pre>
        </div>

        <div className="mt-6 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-charcoal mb-2">💡 Pro Tips:</h4>
          <ul className="text-sm text-charcoal/70 font-lato space-y-1">
            <li>• Take photos on models or mannequins for better sales</li>
            <li>• Include detail shots (fabric, buttons, etc.)</li>
            <li>• Use consistent lighting and background</li>
            <li>• Consider multiple angles per dress</li>
            <li>• Compress images to keep website fast</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
