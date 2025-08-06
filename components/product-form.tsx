"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { ImageUpload } from "./image-upload"
import { InventoryManager } from "./inventory-manager"
import { X, Plus, Save, ArrowLeft, CheckCircle, AlertCircle, Loader2, Eye, Lightbulb } from 'lucide-react'
import type { Product } from "@/lib/supabase-db"

interface ProductFormProps {
  product?: Product
  onSave: (product: Omit<Product, "id" | "created_at" | "updated_at">) => Promise<{ success: boolean; product?: Product; error?: string }>
  onCancel: () => void
}

export function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    price: product?.price || 0,
    description: product?.description || "",
    images: product?.images || [],
    featured: product?.featured || false,
    category: product?.category || "Bubble Dresses",
    sizes: product?.sizes || ["S", "M", "L", "XL"],
    colors: product?.colors || ["Black"],
    inventory: product?.inventory || {},
    status: product?.status || ("active" as const),
  })

  const [newSize, setNewSize] = useState("")
  const [newColor, setNewColor] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState("")
  const [currentStep, setCurrentStep] = useState(1)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  // Track form changes
  useEffect(() => {
    if (product) {
      const hasChanges = JSON.stringify(formData) !== JSON.stringify({
        name: product.name,
        price: product.price,
        description: product.description,
        images: product.images,
        featured: product.featured,
        category: product.category,
        sizes: product.sizes,
        colors: product.colors,
        inventory: product.inventory,
        status: product.status,
      })
      setHasUnsavedChanges(hasChanges)
    } else {
      setHasUnsavedChanges(
        formData.name.trim() !== "" || 
        formData.price > 0 || 
        formData.description.trim() !== "" || 
        formData.images.length > 0
      )
    }
  }, [formData, product])

  const validateForm = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = []

    if (!formData.name.trim()) {
      errors.push("Product name is required")
    }

    if (formData.price <= 0) {
      errors.push("Price must be greater than 0")
    }

    if (formData.images.length === 0) {
      errors.push("At least one image is required")
    }

    if (formData.sizes.length === 0) {
      errors.push("At least one size is required")
    }

    if (formData.colors.length === 0) {
      errors.push("At least one color is required")
    }

    return { isValid: errors.length === 0, errors }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const { isValid, errors } = validateForm()
    
    if (!isValid) {
      setErrorMessage(errors.join(", "))
      setSaveStatus('error')
      return
    }

    setIsSubmitting(true)
    setSaveStatus('saving')
    setErrorMessage("")

    try {
      const result = await onSave(formData)
      
      if (result.success) {
        setSaveStatus('success')
        setHasUnsavedChanges(false)
        
        // Show success message for 2 seconds, then redirect
        setTimeout(() => {
          onCancel() // This will take them back to the products list
        }, 2000)
      } else {
        setSaveStatus('error')
        setErrorMessage(result.error || 'Failed to save product')
      }
    } catch (error) {
      console.error("Error saving product:", error)
      setSaveStatus('error')
      setErrorMessage('An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  const addSize = () => {
    const trimmedSize = newSize.trim()
    if (trimmedSize && !formData.sizes.includes(trimmedSize)) {
      setFormData((prev) => ({
        ...prev,
        sizes: [...prev.sizes, trimmedSize],
      }))
      setNewSize("")
    }
  }

  const removeSize = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((s) => s !== size),
      inventory: Object.fromEntries(Object.entries(prev.inventory).filter(([key]) => !key.startsWith(size + "-"))),
    }))
  }

  const addColor = () => {
    const trimmedColor = newColor.trim()
    if (trimmedColor && !formData.colors.includes(trimmedColor)) {
      setFormData((prev) => ({
        ...prev,
        colors: [...prev.colors, trimmedColor],
      }))
      setNewColor("")
    }
  }

  const removeColor = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.filter((c) => c !== color),
      inventory: Object.fromEntries(Object.entries(prev.inventory).filter(([key]) => !key.endsWith("-" + color))),
    }))
  }

  const getProgressPercentage = () => {
    let completed = 0
    const total = 6

    if (formData.name.trim()) completed++
    if (formData.price > 0) completed++
    if (formData.description.trim()) completed++
    if (formData.images.length > 0) completed++
    if (formData.sizes.length > 0) completed++
    if (formData.colors.length > 0) completed++

    return Math.round((completed / total) * 100)
  }

  // Success state
  if (saveStatus === 'success') {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <Card className="max-w-md mx-auto border-green-200 bg-green-50">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              🎉 Product Saved Successfully!
            </h2>
            <p className="text-green-700 mb-6">
              Your dress "{formData.name}" has been {product ? 'updated' : 'added to your collection'}. 
              It's now {formData.status === 'active' ? 'live on your website' : 'saved as a draft'}.
            </p>
            <div className="flex flex-col gap-3">
              <Button 
                onClick={onCancel}
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <Eye className="w-4 h-4 mr-2" />
                View All Products
              </Button>
              <p className="text-xs text-green-600">Redirecting automatically in 2 seconds...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Enhanced Progress indicator */}
      <Card className="border-dusty-rose/20 bg-gradient-to-r from-dusty-rose/5 to-dusty-rose/10">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-charcoal font-playfair">
              {product ? 'Editing Product' : 'Adding New Product'}
            </h2>
            <div className="flex items-center space-x-2">
              {hasUnsavedChanges && (
                <Badge variant="outline" className="text-orange-600 border-orange-600">
                  Unsaved Changes
                </Badge>
              )}
              <Badge className="bg-dusty-rose text-white">
                {getProgressPercentage()}% Complete
              </Badge>
            </div>
          </div>
          
          <div className="w-full bg-white rounded-full h-3 shadow-inner">
            <div 
              className="bg-gradient-to-r from-dusty-rose to-dusty-rose/80 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-charcoal/60 mt-2">
            <span>Basic Info</span>
            <span>Images</span>
            <span>Variants</span>
            <span>Inventory</span>
            <span>Ready to Save!</span>
          </div>
        </CardContent>
      </Card>

      {/* Error Display */}
      {saveStatus === 'error' && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
              <div>
                <h4 className="font-semibold text-red-800">Error Saving Product</h4>
                <p className="text-red-700 text-sm">{errorMessage}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="w-8 h-8 bg-dusty-rose text-white rounded-full flex items-center justify-center text-sm mr-3">
                1
              </span>
              Basic Information
              {formData.name.trim() && formData.price > 0 && (
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-charcoal block mb-2">
                  Product Name *
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Classic Black Bubble Dress"
                  required
                  className="text-base"
                />
                {formData.name.trim() && (
                  <p className="text-xs text-green-600 mt-1 flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Great name!
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-charcoal block mb-2">
                  Price (KES) *
                </label>
                <Input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: Number.parseInt(e.target.value) || 0 }))}
                  placeholder="2500"
                  min="1"
                  required
                  className="text-base"
                />
                {formData.price > 0 && (
                  <p className="text-xs text-green-600 mt-1 flex items-center">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Price set: KES {formData.price.toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-charcoal block mb-2">
                Description
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Describe the dress, its features, and what makes it special..."
                rows={4}
                className="text-base"
              />
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-charcoal/60">
                  💡 Tip: Mention fabric, fit, and occasions it's perfect for
                </p>
                <span className="text-xs text-charcoal/60">
                  {formData.description.length} characters
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-charcoal block mb-2">
                  Category
                </label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                  placeholder="Bubble Dresses"
                  className="text-base"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-charcoal block mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, status: e.target.value as "active" | "draft" | "archived" }))
                  }
                  className="w-full p-3 border border-gray-300 rounded-md text-base"
                >
                  <option value="active">Active (Visible to customers)</option>
                  <option value="draft">Draft (Hidden from customers)</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Switch
                checked={formData.featured}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, featured: checked }))}
              />
              <div>
                <label className="text-sm font-medium text-charcoal">Featured Product</label>
                <p className="text-xs text-charcoal/60">Featured products appear on the homepage</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Images */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="w-8 h-8 bg-dusty-rose text-white rounded-full flex items-center justify-center text-sm mr-3">
                2
              </span>
              Product Images *
              {formData.images.length > 0 && (
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ImageUpload
              images={formData.images}
              onImagesChange={(images) => setFormData((prev) => ({ ...prev, images }))}
            />
            {formData.images.length > 0 && (
              <p className="text-xs text-green-600 mt-2 flex items-center">
                <CheckCircle className="w-3 h-3 mr-1" />
                {formData.images.length} image{formData.images.length > 1 ? 's' : ''} uploaded
              </p>
            )}
          </CardContent>
        </Card>

        {/* Sizes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="w-8 h-8 bg-dusty-rose text-white rounded-full flex items-center justify-center text-sm mr-3">
                3
              </span>
              Available Sizes *
              {formData.sizes.length > 0 && (
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {formData.sizes.map((size) => (
                <Badge key={size} variant="outline" className="flex items-center gap-2 px-3 py-1">
                  {size}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSize(size)}
                    className="w-4 h-4 p-0 hover:bg-red-100"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
                placeholder="Add size (e.g., XXL)"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSize())}
                className="flex-1"
              />
              <Button type="button" onClick={addSize} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Colors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="w-8 h-8 bg-dusty-rose text-white rounded-full flex items-center justify-center text-sm mr-3">
                3
              </span>
              Available Colors *
              {formData.colors.length > 0 && (
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {formData.colors.map((color) => (
                <Badge key={color} variant="outline" className="flex items-center gap-2 px-3 py-1">
                  {color}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeColor(color)}
                    className="w-4 h-4 p-0 hover:bg-red-100"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                placeholder="Add color (e.g., Navy Blue)"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addColor())}
                className="flex-1"
              />
              <Button type="button" onClick={addColor} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Inventory */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <span className="w-8 h-8 bg-dusty-rose text-white rounded-full flex items-center justify-center text-sm mr-3">
                4
              </span>
              Inventory Management
              {Object.keys(formData.inventory).length > 0 && (
                <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <InventoryManager
              sizes={formData.sizes}
              colors={formData.colors}
              inventory={formData.inventory}
              onInventoryChange={(inventory) => setFormData((prev) => ({ ...prev, inventory }))}
            />
          </CardContent>
        </Card>

        {/* Enhanced Save Section */}
        <Card className="border-2 border-dusty-rose/30 bg-gradient-to-r from-dusty-rose/5 to-dusty-rose/10">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-charcoal font-playfair mb-2">
                Ready to Save Your Product?
              </h3>
              <p className="text-charcoal/70">
                Review your product details and save to {formData.status === 'active' ? 'publish live' : 'save as draft'}
              </p>
            </div>

            {/* Pre-save validation display */}
            <div className="bg-white rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-charcoal mb-3">Product Summary:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center">
                  {formData.name.trim() ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                  )}
                  <span>Name: {formData.name.trim() || 'Not set'}</span>
                </div>
                <div className="flex items-center">
                  {formData.price > 0 ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                  )}
                  <span>Price: {formData.price > 0 ? `KES ${formData.price.toLocaleString()}` : 'Not set'}</span>
                </div>
                <div className="flex items-center">
                  {formData.images.length > 0 ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                  )}
                  <span>Images: {formData.images.length} uploaded</span>
                </div>
                <div className="flex items-center">
                  {formData.sizes.length > 0 && formData.colors.length > 0 ? (
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
                  )}
                  <span>Variants: {formData.sizes.length} sizes, {formData.colors.length} colors</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onCancel} 
                disabled={isSubmitting}
                className="px-8 py-3"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              
              {/* PROMINENT SAVE BUTTON */}
              <Button
                type="submit"
                className="bg-gradient-to-r from-dusty-rose to-dusty-rose/90 hover:from-dusty-rose/90 hover:to-dusty-rose text-white px-12 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
                disabled={isSubmitting || getProgressPercentage() < 60}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Saving Product...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-3" />
                    {product ? 'Update Product' : 'Save Product'}
                  </>
                )}
              </Button>
            </div>

            {/* Save Instructions */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start">
                <Lightbulb className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">Save Instructions:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>Active:</strong> Product will be visible to customers immediately</li>
                    <li>• <strong>Draft:</strong> Product will be saved but hidden from customers</li>
                    <li>• <strong>Featured:</strong> Product will appear on your homepage</li>
                    <li>• All data is automatically backed up and secure</li>
                  </ul>
                </div>
              </div>
            </div>

            {getProgressPercentage() < 60 && (
              <p className="text-center text-orange-600 text-sm mt-4">
                Complete at least 60% of the form to enable saving
              </p>
            )}
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
