"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { productDB } from "@/lib/supabase-db"
import { AdminHeader } from "@/components/admin-header"
import { Package, Star, AlertTriangle, TrendingUp, Users, ShoppingBag, Eye, Settings, Plus, CheckCircle, ArrowRight, Lightbulb, Camera, Palette, BarChart3 } from 'lucide-react'
import Link from "next/link"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    featuredProducts: 0,
    lowStockProducts: 0,
    totalStock: 0,
    outOfStockProducts: 0,
  })

  const [completedSteps, setCompletedSteps] = useState({
    addedProducts: false,
    setInventory: false,
    reviewedWebsite: false,
  })

  useEffect(() => {
    const loadStats = async () => {
      try {
        const products = await productDB.getAllProducts()

        const totalStock = products.reduce((total, product) => {
          return total + Object.values(product.inventory).reduce((sum, stock) => sum + stock, 0)
        }, 0)

        const lowStockProducts = products.filter((product) => {
          const productStock = Object.values(product.inventory).reduce((sum, stock) => sum + stock, 0)
          return productStock <= 5 && productStock > 0
        }).length

        const outOfStockProducts = products.filter((product) => {
          const productStock = Object.values(product.inventory).reduce((sum, stock) => sum + stock, 0)
          return productStock === 0
        }).length

        const newStats = {
          totalProducts: products.length,
          activeProducts: products.filter((p) => p.status === "active").length,
          featuredProducts: products.filter((p) => p.featured).length,
          lowStockProducts,
          totalStock,
          outOfStockProducts,
        }

        setStats(newStats)

        // Update completed steps
        setCompletedSteps({
          addedProducts: products.length > 0,
          setInventory: totalStock > 0,
          reviewedWebsite: products.filter((p) => p.status === "active").length > 0,
        })
      } catch (error) {
        console.error("Error loading stats:", error)
      }
    }

    loadStats()
  }, [])

  const getProgressPercentage = () => {
    const steps = Object.values(completedSteps)
    const completed = steps.filter(Boolean).length
    return Math.round((completed / steps.length) * 100)
  }

  const isNewUser = stats.totalProducts === 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream">
      {/* Background Pattern */}
      <div className="fixed inset-0 floral-pattern opacity-20 pointer-events-none" />
      
      <AdminHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Welcome Message */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold gradient-text font-playfair mb-2">
                {isNewUser ? "Welcome to Your Admin Dashboard! 🎉" : "Admin Dashboard"}
              </h1>
              <p className="text-charcoal-light font-lato text-lg">
                {isNewUser 
                  ? "Let's get your beautiful dress boutique set up in just a few steps"
                  : "Manage your Ty Collections website with elegance"
                }
              </p>
            </div>
            
            {/* Quick Add Product Button */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Link href="/admin/products">
                <Button className="btn-feminine px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all group">
                  <Plus className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Add New Product
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Progress Bar for New Users */}
          {isNewUser && (
            <div className="mt-6 p-6 card-feminine border-2 border-dusty-rose/30">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-medium text-charcoal font-playfair">Setup Progress</span>
                <span className="text-lg text-dusty-rose font-semibold">{getProgressPercentage()}% Complete</span>
              </div>
              <div className="w-full bg-white rounded-full h-4 shadow-inner">
                <div 
                  className="bg-gradient-to-r from-dusty-rose to-dusty-rose-dark h-4 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${getProgressPercentage()}%` }}
                ></div>
              </div>
              <p className="text-sm text-charcoal-light mt-3 font-lato">Complete the setup to start selling your beautiful dresses online! ✨</p>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        {!isNewUser && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-feminine hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mr-4">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal-light font-lato">Total Products</p>
                    <p className="text-3xl font-bold gradient-text font-playfair">{stats.totalProducts}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mr-4">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal-light font-lato">Active Products</p>
                    <p className="text-3xl font-bold text-green-600 font-playfair">{stats.activeProducts}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mr-4">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal-light font-lato">Total Stock</p>
                    <p className="text-3xl font-bold text-blue-600 font-playfair">{stats.totalStock}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-feminine hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mr-4">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal-light font-lato">Low Stock</p>
                    <p className="text-3xl font-bold text-orange-600 font-playfair">{stats.lowStockProducts}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="card-feminine hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gradient-text font-playfair">
                <Package className="w-5 h-5 mr-2" />
                Product Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-charcoal-light mb-4 font-lato">
                Add, edit, and manage your dress collection with full inventory control.
              </p>
              <Link href="/admin/products">
                <Button className="btn-feminine w-full text-base py-3">
                  <Package className="w-5 h-5 mr-2" />
                  Manage Products
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="card-feminine hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gradient-text font-playfair">
                <Eye className="w-5 h-5 mr-2" />
                View Website
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-charcoal-light mb-4 font-lato">See how your products look on the live website.</p>
              <div className="space-y-2">
                <Link href="/">
                  <Button variant="outline" className="w-full border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white">
                    <Eye className="w-4 h-4 mr-2" />
                    View Homepage
                  </Button>
                </Link>
                <Link href="/shop">
                  <Button variant="outline" className="w-full border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white">
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    View Shop
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="card-feminine hover-lift">
            <CardHeader>
              <CardTitle className="flex items-center gradient-text font-playfair">
                <Settings className="w-5 h-5 mr-2" />
                Website Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-charcoal-light mb-4 font-lato">Manage your business policies and settings.</p>
              <div className="space-y-2">
                <Link href="/testimonials">
                  <Button variant="outline" className="w-full border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white">
                    <Users className="w-4 h-4 mr-2" />
                    View Reviews
                  </Button>
                </Link>
                <Link href="/policies">
                  <Button variant="outline" className="w-full border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white">
                    <Settings className="w-4 h-4 mr-2" />
                    View Policies
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts */}
        {(stats.lowStockProducts > 0 || stats.outOfStockProducts > 0) && (
          <Card className="mb-8 border-orange-200 bg-orange-50 card-feminine">
            <CardHeader>
              <CardTitle className="text-orange-800 flex items-center font-playfair">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Inventory Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {stats.lowStockProducts > 0 && (
                  <p className="text-orange-700 font-lato">⚠️ {stats.lowStockProducts} product(s) are running low on stock</p>
                )}
                {stats.outOfStockProducts > 0 && (
                  <p className="text-red-700 font-lato">🚫 {stats.outOfStockProducts} product(s) are out of stock</p>
                )}
              </div>
              <Link href="/admin/products">
                <Button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white">Manage Inventory</Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Pro Tips */}
        <Card className="card-feminine">
          <CardHeader>
            <CardTitle className="flex items-center gradient-text font-playfair">
              <Lightbulb className="w-5 h-5 mr-2" />
              Pro Tips for Success ✨
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Camera className="w-5 h-5 text-dusty-rose mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-charcoal font-playfair">Photography Tips</h4>
                    <p className="text-sm text-charcoal-light font-lato">Use natural light and clean backgrounds for professional-looking photos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Palette className="w-5 h-5 text-dusty-rose mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-charcoal font-playfair">Product Descriptions</h4>
                    <p className="text-sm text-charcoal-light font-lato">Highlight unique features and benefits that make customers want to buy</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <BarChart3 className="w-5 h-5 text-dusty-rose mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-charcoal font-playfair">Inventory Management</h4>
                    <p className="text-sm text-charcoal-light font-lato">Keep stock levels updated to avoid disappointing customers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-dusty-rose mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-charcoal font-playfair">Featured Products</h4>
                    <p className="text-sm text-charcoal-light font-lato">Mark your best sellers as featured to boost homepage visibility</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
