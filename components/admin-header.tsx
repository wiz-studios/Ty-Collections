"use client"

import { Button } from "@/components/ui/button"
import { LogOut, User, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export function AdminHeader() {
  const router = useRouter()

  const handleLogout = () => {
    // Clear admin session
    localStorage.removeItem("ty-admin-session")
    localStorage.removeItem("ty-admin-login-time")

    // Redirect to login
    router.push("/admin/login")
  }

  return (
    <header className="nav-feminine border-b border-dusty-rose/20 mb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link href="/admin">
              <h1 className="text-xl font-bold gradient-text font-playfair">Ty Collections Admin ✨</h1>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button
                variant="outline"
                size="sm"
                className="border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white bg-transparent"
              >
                <Home className="w-4 h-4 mr-2" />
                View Website
              </Button>
            </Link>

            <ThemeToggle />

            <div className="flex items-center space-x-2 text-sm text-charcoal-light">
              <User className="w-4 h-4" />
              <span>Admin</span>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
