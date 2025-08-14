"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "./product-card"
import { productDB, type Product } from "@/lib/supabase-db"
import { products as fallbackProducts } from "@/lib/products"

interface ProductSyncProps {
  showFeaturedOnly?: boolean
}

export function ProductSync({ showFeaturedOnly = false }: ProductSyncProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      // Try to load from Supabase first
      const supabaseProducts = await productDB.getAllProducts()
      
      if (supabaseProducts.length > 0) {
        // Filter active products only for customers
        const activeProducts = supabaseProducts.filter(product => product.status === "active")
        setProducts(activeProducts)
      } else {
        // Fallback to static products if no Supabase products
        setProducts(fallbackProducts)
      }
    } catch (error) {
      console.error("Error loading products:", error)
      setError("Failed to load products")
      // Use fallback products on error
      setProducts(fallbackProducts)
    } finally {
      setIsLoading(false)
    }
  }

  const displayProducts = showFeaturedOnly 
    ? products.filter(product => product.featured)
    : products

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="card-feminine h-96 mb-4">
              <div className="bg-gradient-to-br from-dusty-rose/20 to-dusty-rose/10 h-64 rounded-t-lg"></div>
              <div className="p-6">
                <div className="bg-dusty-rose/20 h-4 rounded mb-2"></div>
                <div className="bg-dusty-rose/20 h-4 rounded w-2/3 mb-4"></div>
                <div className="bg-dusty-rose/20 h-10 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4 text-dusty-rose/40">💔</div>
        <h3 className="text-2xl font-bold text-charcoal mb-4 font-playfair">Oops! Something went wrong</h3>
        <p className="text-charcoal-light mb-6 font-lato">{error}</p>
        <button
          onClick={loadProducts}
          className="btn-feminine px-6 py-3"
        >
          Try Again ✨
        </button>
      </div>
    )
  }

  if (displayProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4 text-dusty-rose/40">🌸</div>
        <h3 className="text-2xl font-bold text-charcoal mb-4 font-playfair">No dresses available</h3>
        <p className="text-charcoal-light mb-6 font-lato">
          {showFeaturedOnly 
            ? "No featured dresses at the moment. Check back soon for new arrivals!"
            : "Our collection is being updated. Please check back soon!"
          }
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {displayProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showFeaturedBadge={!showFeaturedOnly}
        />
      ))}
    </div>
  )
}
