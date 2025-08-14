"use client"

import { MessageCircle } from 'lucide-react'
import { useState } from "react"

interface FloatingWhatsAppProps {
  message: string
}

export function FloatingWhatsApp({ message }: FloatingWhatsAppProps) {
  const [isHovered, setIsHovered] = useState(false)
  const whatsappNumber = "254719267759"

  const createWhatsAppLink = (text: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
  }

  const handleClick = () => {
    window.open(createWhatsAppLink(message), "_blank")
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full w-16 h-16 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 float-animation"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        
        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping" />
        
        {/* Tooltip */}
        {isHovered && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-charcoal text-white text-sm rounded-lg shadow-lg whitespace-nowrap opacity-0 animate-in fade-in duration-200">
            Chat with us! 💕
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-charcoal" />
          </div>
        )}
      </button>
    </div>
  )
}
