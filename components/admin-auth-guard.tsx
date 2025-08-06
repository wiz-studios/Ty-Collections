"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Lock, Loader2 } from 'lucide-react'

interface AdminAuthGuardProps {
  children: React.ReactNode
}

export function AdminAuthGuard({ children }: AdminAuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const router = useRouter()

  useEffect(() => {
    checkAuthentication()
  }, [])

  const checkAuthentication = () => {
    try {
      const session = localStorage.getItem("ty-admin-session")
      const loginTime = localStorage.getItem("ty-admin-login-time")

      if (!session || session !== "authenticated") {
        setIsAuthenticated(false)
        router.push("/admin/login")
        return
      }

      // Check if session is expired (24 hours)
      if (loginTime) {
        const loginTimestamp = parseInt(loginTime)
        const now = Date.now()
        const twentyFourHours = 24 * 60 * 60 * 1000

        if (now - loginTimestamp > twentyFourHours) {
          // Session expired
          localStorage.removeItem("ty-admin-session")
          localStorage.removeItem("ty-admin-login-time")
          setIsAuthenticated(false)
          router.push("/admin/login")
          return
        }
      }

      setIsAuthenticated(true)
    } catch (error) {
      console.error("Auth check error:", error)
      setIsAuthenticated(false)
      router.push("/admin/login")
    }
  }

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream flex items-center justify-center">
        <Card className="card-feminine p-8">
          <CardContent className="flex flex-col items-center space-y-4">
            <Loader2 className="w-8 h-8 text-dusty-rose animate-spin" />
            <p className="text-charcoal font-lato">Checking authentication...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream flex items-center justify-center">
        <Card className="card-feminine p-8">
          <CardContent className="flex flex-col items-center space-y-4">
            <Lock className="w-8 h-8 text-dusty-rose" />
            <p className="text-charcoal font-lato">Redirecting to login...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Authenticated - show admin content
  return <>{children}</>
}
