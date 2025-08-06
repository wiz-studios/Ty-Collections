"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from 'lucide-react'
import { cn } from "@/lib/utils"

interface WhatsAppButtonProps {
  message: string
  children: React.ReactNode
  className?: string
  size?: "sm" | "default" | "lg"
  variant?: "default" | "outline" | "ghost"
  fullWidth?: boolean
}

export function WhatsAppButton({
  message,
  children,
  className,
  size = "default",
  variant = "default",
  fullWidth = false,
}: WhatsAppButtonProps) {
  const whatsappNumber = "254719267759"

  const createWhatsAppLink = (text: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
  }

  const handleClick = () => {
    window.open(createWhatsAppLink(message), "_blank")
  }

  return (
    <Button
      onClick={handleClick}
      size={size}
      variant={variant}
      className={cn(
        "transition-all duration-300 font-lato font-medium",
        variant === "default" && "btn-feminine",
        variant === "outline" && "border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white bg-transparent",
        variant === "ghost" && "text-dusty-rose hover:bg-dusty-rose/10",
        fullWidth && "w-full",
        className
      )}
    >
      <MessageCircle className="w-4 h-4 mr-2" />
      {children}
    </Button>
  )
}
