"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ProductForm } from "@/components/product-form"
import { AdminHeader } from "@/components/admin-header"
import { productDB, type Product } from "@/lib/supabase-db"
import { Plus, Search, Edit, Trash2, Eye, Package, Star, ArrowLeft, Database, HardDrive, CheckCircle, AlertCircle } from 'lucide-react'
import Link from "next/link"

export default function ProductsAdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "draft" | "archived">("all")
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, searchTerm, statusFilter])

  const loadProducts = async () => {
    try {
      setIsLoading(true)
      const allProducts = await productDB.getAllProducts()
      setProducts(allProducts)
    } catch (error) {
      console.error("Error loading products:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((product) => product.status === statusFilter)
    }

    setFilteredProducts(filtered)
  }

  const handleSaveProduct = async (productData: Omit<Product, "id" | "created_at" | "updated_at">) => {
    try {
      let result
      if (editingProduct) {
        result = await productDB.updateProduct(editingProduct.id, productData)
      } else {
        result = await productDB.saveProduct(productData)
      }

      if (result.success) {
        await loadProducts()
        return result
      } else {
        return result
      }
    } catch (error) {
      console.error("Error saving product:", error)
      return { success: false, error: 'An unexpected error occurred' }
    }
  }

  const handleDeleteProduct = async (id: string, productName: string) => {
    if (confirm(`Are you sure you want to delete "${productName}"? This action cannot be undone.`)) {
      try {
        const result = await productDB.deleteProduct(id)
        if (result.success) {
          await loadProducts()
          alert("Product deleted successfully!")
        } else {
          alert(`Error deleting product: ${result.error}`)
        }
      } catch (error) {
        console.error("Error deleting product:", error)
        alert("Error deleting product. Please try again.")
      }
    }
  }

  const handleAddNewProduct = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleCancelForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  const getTotalStock = (product: Product) => {
    return Object.values(product.inventory).reduce((total, stock) => total + stock, 0)
  }

  const getStockStatus = (product: Product) => {
    const total = getTotalStock(product)
    if (total === 0) return { status: "out", color: "bg-red-500" }
    if (total <= 5) return { status: "low", color: "bg-orange-500" }
    return { status: "good", color: "bg-green-500" }
  }

  // Show the product form
  if (showForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream">
        {/* Background Pattern */}
        <div className="fixed inset-0 floral-pattern opacity-20 pointer-events-none" />
        
        <AdminHeader />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="mb-8">
            <Button
              onClick={handleCancelForm}
              variant="outline"
              className="mb-4 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </Button>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold gradient-text font-playfair">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h1>
                <p className="text-charcoal-light font-lato text-lg">
                  {editingProduct ? "Update your product details" : "Add a new dress to your collection"}
                </p>
              </div>
              
              {/* Storage indicator */}
              <div className="flex items-center space-x-2 text-sm text-charcoal-light">
                {productDB.isUsingDatabase() ? (
                  <Database className="w-4 h-4 text-green-500" />
                ) : (
                  <HardDrive className="w-4 h-4 text-blue-500" />
                )}
                <span>Saving to: {productDB.getStorageType()}</span>
              </div>
            </div>
          </div>

          <ProductForm
            product={editingProduct || undefined}
            onSave={handleSaveProduct}
            onCancel={handleCancelForm}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-soft-cream via-white to-soft-cream">
      {/* Background Pattern */}
      <div className="fixed inset-0 floral-pattern opacity-20 pointer-events-none" />
      
      <AdminHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold gradient-text font-playfair">Product Management</h1>
            <div className="flex items-center space-x-4 mt-2">
              <p className="text-charcoal-light font-lato text-lg">Manage your dress collection and inventory</p>
              <div className="flex items-center space-x-2 text-sm text-charcoal-light">
                {productDB.isUsingDatabase() ? (
                  <>
                    <Database className="w-4 h-4 text-green-500" />
                    <span>Database Connected</span>
                  </>
                ) : (
                  <>
                    <HardDrive className="w-4 h-4 text-blue-500" />
                    <span>Local Storage</span>
                  </>
                )}
              </div>
            </div>
          </div>
          
          {/* Add Product Button */}
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              onClick={handleAddNewProduct}
              className="btn-feminine px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              size="lg"
            >
              <Plus className="w-6 h-6 mr-2" />
              Add New Product
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="card-feminine hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-dusty-rose to-dusty-rose-dark rounded-full flex items-center justify-center mr-4">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal-light font-lato">Total Products</p>
                  <p className="text-3xl font-bold gradient-text font-playfair">{products.length}</p>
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
                  <p className="text-sm font-medium text-charcoal-light font-lato">Active</p>
                  <p className="text-3xl font-bold text-green-600 font-playfair">
                    {products.filter((p) => p.status === "active").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-feminine hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mr-4">
                  <Edit className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal-light font-lato">Drafts</p>
                  <p className="text-3xl font-bold text-orange-600 font-playfair">
                    {products.filter((p) => p.status === "draft").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-feminine hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mr-4">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal-light font-lato">Low Stock</p>
                  <p className="text-3xl font-bold text-red-600 font-playfair">
                    {products.filter((p) => getTotalStock(p) <= 5 && getTotalStock(p) > 0).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="card-feminine mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dusty-rose w-4 h-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-feminine pl-10"
                  />
                </div>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="input-feminine"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid or Empty State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="card-feminine animate-pulse">
                <div className="h-48 bg-dusty-rose/20 rounded-t-lg"></div>
                <CardContent className="p-6">
                  <div className="h-4 bg-dusty-rose/20 rounded mb-2"></div>
                  <div className="h-4 bg-dusty-rose/20 rounded w-2/3 mb-4"></div>
                  <div className="h-10 bg-dusty-rose/20 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <Card className="card-feminine border-2 border-dashed border-dusty-rose/30">
            <CardContent className="p-16 text-center">
              <Package className="w-20 h-20 text-dusty-rose/40 mx-auto mb-6" />
              <h3 className="text-3xl font-semibold text-charcoal mb-4 font-playfair">
                {products.length === 0 ? "No products yet" : "No products found"}
              </h3>
              <p className="text-charcoal-light mb-8 text-lg max-w-md mx-auto font-lato">
                {products.length === 0
                  ? "Get started by adding your first dress to the collection. Upload photos, set prices, and manage inventory all in one place."
                  : searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search terms or filters to find what you're looking for."
                  : "No products match your current filters."}
              </p>
              
              {products.length === 0 && (
                <div className="space-y-4">
                  <Button
                    onClick={handleAddNewProduct}
                    className="btn-feminine px-8 py-4 text-lg shadow-lg transform hover:scale-105 transition-all"
                    size="lg"
                  >
                    <Plus className="w-6 h-6 mr-2" />
                    Add Your First Product
                  </Button>
                  
                  <div className="text-sm text-charcoal-light mt-4 font-lato">
                    <p>💡 <strong>Tip:</strong> Take high-quality photos with good lighting for better sales</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const stockStatus = getStockStatus(product)
              const totalStock = getTotalStock(product)

              return (
                <Card key={product.id} className="card-feminine hover-lift overflow-hidden">
                  <div className="relative">
                    {product.images.length > 0 ? (
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-dusty-rose/20 to-dusty-rose/10 flex items-center justify-center">
                        <Package className="w-12 h-12 text-dusty-rose/40" />
                      </div>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-2 left-2">
                      <Badge
                        variant={product.status === "active" ? "default" : "secondary"}
                        className={product.status === "active" ? "bg-green-500 text-white" : ""}
                      >
                        {product.status}
                      </Badge>
                    </div>

                    {/* Featured Badge */}
                    {product.featured && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}

                    {/* Stock Indicator */}
                    <div className="absolute bottom-2 right-2">
                      <div className={`w-3 h-3 rounded-full ${stockStatus.color}`} title={`Stock: ${totalStock}`} />
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <h3 className="font-semibold text-charcoal font-playfair mb-2 line-clamp-2">{product.name}</h3>
                    <p className="text-dusty-rose font-bold text-lg mb-2 font-lato">KES {product.price.toLocaleString()}</p>
                    <p className="text-sm text-charcoal-light mb-4 line-clamp-2 font-lato">{product.description}</p>

                    <div className="flex items-center justify-between text-sm text-charcoal-light mb-4 font-lato">
                      <span>Stock: {totalStock}</span>
                      <span>{product.sizes.length} sizes</span>
                      <span>{product.colors.length} colors</span>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditProduct(product)}
                        className="flex-1 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white"
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteProduct(product.id, product.name)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/admin">
            <Button variant="outline" className="border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Admin Dashboard
            </Button>
          </Link>
          <Link href="/shop">
            <Button variant="outline" className="border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white">
              <Eye className="w-4 h-4 mr-2" />
              View Live Shop
            </Button>
          </Link>
          <Button
            onClick={handleAddNewProduct}
            className="btn-feminine"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Another Product
          </Button>
        </div>
      </div>
    </div>
  )
}
