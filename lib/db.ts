"use client"

// Simple client-side database using localStorage
// In production, you'd use a real database like Supabase, Firebase, or PostgreSQL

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
  inventory: { [key: string]: number } // size-color combinations
  createdAt: string
  updatedAt: string
  status: "active" | "draft" | "archived"
}

export interface ProductVariant {
  size: string
  color: string
  stock: number
  sku?: string
}

class ProductDB {
  private storageKey = "ty-collections-products"

  getAllProducts(): Product[] {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(this.storageKey)
    return stored ? JSON.parse(stored) : this.getDefaultProducts()
  }

  getProduct(id: string): Product | null {
    const products = this.getAllProducts()
    return products.find((p) => p.id === id) || null
  }

  saveProduct(product: Omit<Product, "id" | "createdAt" | "updatedAt">): Product {
    const products = this.getAllProducts()
    const now = new Date().toISOString()

    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: now,
      updatedAt: now,
    }

    products.push(newProduct)
    this.saveProducts(products)

    // Trigger custom event to update UI
    window.dispatchEvent(new CustomEvent("productsUpdated"))

    return newProduct
  }

  updateProduct(id: string, updates: Partial<Product>): Product | null {
    const products = this.getAllProducts()
    const index = products.findIndex((p) => p.id === id)

    if (index === -1) return null

    products[index] = {
      ...products[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    this.saveProducts(products)

    // Trigger custom event to update UI
    window.dispatchEvent(new CustomEvent("productsUpdated"))

    return products[index]
  }

  deleteProduct(id: string): boolean {
    const products = this.getAllProducts()
    const filtered = products.filter((p) => p.id !== id)

    if (filtered.length === products.length) return false

    this.saveProducts(filtered)

    // Trigger custom event to update UI
    window.dispatchEvent(new CustomEvent("productsUpdated"))

    return true
  }

  private saveProducts(products: Product[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(products))
  }

  private getDefaultProducts(): Product[] {
    const defaultProducts: Product[] = [
      {
        id: "1",
        name: "Classic Black Bubble Dress",
        price: 2500,
        description:
          "Elegant black bubble dress perfect for any occasion. Made with high-quality fabric for comfort and style.",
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
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: "active",
      },
      {
        id: "2",
        name: "Dusty Rose Bubble Dress",
        price: 2800,
        description:
          "Beautiful dusty rose colored bubble dress that flatters every figure. Perfect for special occasions.",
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
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: "active",
      },
    ]

    this.saveProducts(defaultProducts)
    return defaultProducts
  }
}

export const productDB = new ProductDB()
