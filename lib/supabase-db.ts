"use client"

import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'your-supabase-url'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseKey)

export interface Product {
  id: string
  name: string
  price: number
  description: string
  images: string[]
  featured: boolean
  category: string
  sizes: string[]
  colors: string[]
  inventory: { [key: string]: number }
  created_at: string
  updated_at: string
  status: "active" | "draft" | "archived"
}

export interface ProductVariant {
  size: string
  color: string
  stock: number
  sku?: string
}

class SupabaseProductDB {
  // Fallback to localStorage if Supabase is not configured
  private useLocalStorage = !supabaseUrl.includes('supabase.co')

  async getAllProducts(): Promise<Product[]> {
    if (this.useLocalStorage) {
      return this.getLocalStorageProducts()
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Supabase error, falling back to localStorage:', error)
        return this.getLocalStorageProducts()
      }

      return data || []
    } catch (error) {
      console.error('Database connection error, using localStorage:', error)
      return this.getLocalStorageProducts()
    }
  }

  async getProduct(id: string): Promise<Product | null> {
    if (this.useLocalStorage) {
      const products = this.getLocalStorageProducts()
      return products.find(p => p.id === id) || null
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.error('Supabase error:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Database error:', error)
      return null
    }
  }

  async saveProduct(product: Omit<Product, "id" | "created_at" | "updated_at">): Promise<{ success: boolean; product?: Product; error?: string }> {
    const now = new Date().toISOString()
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      created_at: now,
      updated_at: now,
    }

    if (this.useLocalStorage) {
      try {
        const products = this.getLocalStorageProducts()
        products.push(newProduct)
        this.saveLocalStorageProducts(products)
        
        // Trigger custom event to update UI
        window.dispatchEvent(new CustomEvent("productsUpdated"))
        
        return { success: true, product: newProduct }
      } catch (error) {
        return { success: false, error: 'Failed to save to local storage' }
      }
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .insert([newProduct])
        .select()
        .single()

      if (error) {
        console.error('Supabase save error, falling back to localStorage:', error)
        // Fallback to localStorage
        const products = this.getLocalStorageProducts()
        products.push(newProduct)
        this.saveLocalStorageProducts(products)
        window.dispatchEvent(new CustomEvent("productsUpdated"))
        return { success: true, product: newProduct }
      }

      // Trigger custom event to update UI
      window.dispatchEvent(new CustomEvent("productsUpdated"))
      
      return { success: true, product: data }
    } catch (error) {
      console.error('Database save error:', error)
      return { success: false, error: 'Failed to save product' }
    }
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<{ success: boolean; product?: Product; error?: string }> {
    const updatedData = {
      ...updates,
      updated_at: new Date().toISOString(),
    }

    if (this.useLocalStorage) {
      try {
        const products = this.getLocalStorageProducts()
        const index = products.findIndex(p => p.id === id)
        
        if (index === -1) {
          return { success: false, error: 'Product not found' }
        }

        products[index] = { ...products[index], ...updatedData }
        this.saveLocalStorageProducts(products)
        window.dispatchEvent(new CustomEvent("productsUpdated"))
        
        return { success: true, product: products[index] }
      } catch (error) {
        return { success: false, error: 'Failed to update in local storage' }
      }
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .update(updatedData)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Supabase update error:', error)
        return { success: false, error: 'Failed to update product' }
      }

      window.dispatchEvent(new CustomEvent("productsUpdated"))
      return { success: true, product: data }
    } catch (error) {
      console.error('Database update error:', error)
      return { success: false, error: 'Failed to update product' }
    }
  }

  async deleteProduct(id: string): Promise<{ success: boolean; error?: string }> {
    if (this.useLocalStorage) {
      try {
        const products = this.getLocalStorageProducts()
        const filtered = products.filter(p => p.id !== id)
        
        if (filtered.length === products.length) {
          return { success: false, error: 'Product not found' }
        }

        this.saveLocalStorageProducts(filtered)
        window.dispatchEvent(new CustomEvent("productsUpdated"))
        
        return { success: true }
      } catch (error) {
        return { success: false, error: 'Failed to delete from local storage' }
      }
    }

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Supabase delete error:', error)
        return { success: false, error: 'Failed to delete product' }
      }

      window.dispatchEvent(new CustomEvent("productsUpdated"))
      return { success: true }
    } catch (error) {
      console.error('Database delete error:', error)
      return { success: false, error: 'Failed to delete product' }
    }
  }

  // localStorage fallback methods
  private getLocalStorageProducts(): Product[] {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem("ty-collections-products")
    return stored ? JSON.parse(stored) : this.getDefaultProducts()
  }

  private saveLocalStorageProducts(products: Product[]) {
    if (typeof window !== "undefined") {
      localStorage.setItem("ty-collections-products", JSON.stringify(products))
    }
  }

  private getDefaultProducts(): Product[] {
    const defaultProducts: Product[] = [
      {
        id: "1",
        name: "Classic Black Bubble Dress",
        price: 2500,
        description: "Elegant black bubble dress perfect for any occasion. Made with high-quality fabric for comfort and style.",
        images: ["/elegant-black-bubble-dress.png"],
        featured: true,
        category: "Bubble Dresses",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black"],
        inventory: {
          "S-Black": 5,
          "M-Black": 8,
          "L-Black": 6,
          "XL-Black": 3,
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: "active",
      },
      {
        id: "2",
        name: "Dusty Rose Bubble Dress",
        price: 2800,
        description: "Beautiful dusty rose colored bubble dress that flatters every figure. Perfect for special occasions.",
        images: ["/dusty-rose-bubble-dress.png"],
        featured: true,
        category: "Bubble Dresses",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Dusty Rose"],
        inventory: {
          "S-Dusty Rose": 4,
          "M-Dusty Rose": 7,
          "L-Dusty Rose": 5,
          "XL-Dusty Rose": 2,
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: "active",
      },
    ]

    this.saveLocalStorageProducts(defaultProducts)
    return defaultProducts
  }

  // Check if using real database or localStorage
  isUsingDatabase(): boolean {
    return !this.useLocalStorage
  }

  // Get storage type for display
  getStorageType(): string {
    return this.useLocalStorage ? 'Local Storage' : 'Supabase Database'
  }
}

export const productDB = new SupabaseProductDB()
