"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, Lock, User, Sparkles } from 'lucide-react'
import Link from "next/link"

export default function AdminLoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  // Simple authentication - in production, use proper authentication
  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "TyCollections2024!" // Change this to a secure password
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      // Set admin session (in production, use proper JWT tokens)
      localStorage.setItem("ty-admin-session", "authenticated")
      localStorage.setItem("ty-admin-login-time", Date.now().toString())
      
      // Redirect to admin dashboard
      router.push("/admin")
    } else {
      setError("Invalid username or password")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="fixed inset-0 floral-pattern opacity-20 pointer-events-none" />
      
      <div className="w-full max-w-md relative">
        {/* Back to Website Link */}
        <div className="text-center mb-6">
          <Link href="/" className="text-dusty-rose hover:text-dusty-rose-dark transition-colors font-lato">
            ← Back to Ty Collections Website
          </Link>
        </div>

        <Card className="card-feminine shadow-2xl">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold gradient-text font-playfair">
              Admin Login ✨
            </CardTitle>
            <p className="text-charcoal-light font-lato">
              Access your Ty Collections dashboard
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Username Field */}
              <div className="space-y-2">
                <label htmlFor="username" className="text-sm font-medium text-charcoal font-lato">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dusty-rose w-4 h-4" />
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input-feminine pl-10"
                    placeholder="Enter your username"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-charcoal font-lato">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dusty-rose w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-feminine pl-10 pr-10"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dusty-rose hover:text-dusty-rose-dark transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-lato">
                  {error}
                </div>
              )}

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="btn-feminine w-full py-3 text-lg font-medium"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Sign In to Dashboard
                  </>
                )}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="bg-dusty-rose/10 border border-dusty-rose/20 rounded-lg p-4 text-center">
              <p className="text-sm text-charcoal-light font-lato mb-2">
                <strong>Demo Credentials:</strong>
              </p>
              <p className="text-xs text-charcoal-light font-lato">
                Username: <code className="bg-white px-2 py-1 rounded">admin</code><br />
                Password: <code className="bg-white px-2 py-1 rounded">TyCollections2024!</code>
              </p>
            </div>

            {/* Security Note */}
            <div className="text-center">
              <p className="text-xs text-charcoal-light font-lato">
                🔒 Your session will expire after 24 hours for security
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-charcoal-light font-lato">
            © 2024 Ty Collections. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}
