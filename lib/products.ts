export interface Product {
  id: number
  name: string
  price: string
  image: string
  images?: string[] // Multiple images for carousel
  whatsappText: string
  featured?: boolean
  colors?: string[]
  sizes?: string[]
  category?: string
  description?: string
}

export const products: Product[] = [
  {
    id: 1,
    name: "Elegant Black Bubble Dress",
    price: "KES 2,500",
    image: "/elegant-black-bubble-dress.png",
    images: [
      "/elegant-black-bubble-dress.png",
      "/elegant-bubble-dress.png"
    ],
    whatsappText: "Hi! I'm interested in the Elegant Black Bubble Dress (KES 2,500). Can you tell me more about sizes and delivery?",
    featured: true,
    colors: ["Black", "Charcoal"],
    sizes: ["S", "M", "L", "XL"],
    category: "Evening Wear",
    description: "Sophisticated black bubble dress perfect for evening events and special occasions."
  },
  {
    id: 2,
    name: "Dusty Rose Bubble Dress",
    price: "KES 2,300",
    image: "/dusty-rose-bubble-dress.png",
    images: [
      "/dusty-rose-bubble-dress.png"
    ],
    whatsappText: "Hi! I love the Dusty Rose Bubble Dress (KES 2,300). Is it available in my size?",
    featured: true,
    colors: ["Dusty Rose", "Blush Pink"],
    sizes: ["S", "M", "L"],
    category: "Casual Wear",
    description: "Romantic dusty rose dress with a flattering bubble silhouette."
  },
  {
    id: 3,
    name: "Navy Blue Bubble Dress",
    price: "KES 2,400",
    image: "/navy-blue-bubble-dress.png",
    images: [
      "/navy-blue-bubble-dress.png"
    ],
    whatsappText: "Hi! I'm interested in the Navy Blue Bubble Dress (KES 2,400). What sizes do you have available?",
    colors: ["Navy Blue", "Royal Blue"],
    sizes: ["S", "M", "L", "XL"],
    category: "Professional",
    description: "Classic navy blue dress suitable for both professional and casual settings."
  },
  {
    id: 4,
    name: "Emerald Green Bubble Dress",
    price: "KES 2,600",
    image: "/emerald-green-bubble-dress.png",
    images: [
      "/emerald-green-bubble-dress.png",
      "/forest-green-bubble-dress.png"
    ],
    whatsappText: "Hi! The Emerald Green Bubble Dress (KES 2,600) caught my eye. Can you share more details?",
    colors: ["Emerald Green", "Forest Green"],
    sizes: ["S", "M", "L"],
    category: "Evening Wear",
    description: "Stunning emerald green dress that makes a bold fashion statement."
  },
  {
    id: 5,
    name: "Burgundy Bubble Dress",
    price: "KES 2,450",
    image: "/burgundy-bubble-dress-model.png",
    images: [
      "/burgundy-bubble-dress-model.png"
    ],
    whatsappText: "Hi! I'm interested in the Burgundy Bubble Dress (KES 2,450). What's the fabric like?",
    featured: true,
    colors: ["Burgundy", "Wine Red"],
    sizes: ["S", "M", "L", "XL"],
    category: "Evening Wear",
    description: "Rich burgundy dress with elegant draping and comfortable fit."
  },
  {
    id: 6,
    name: "Cream Bubble Dress",
    price: "KES 2,200",
    image: "/cream-bubble-dress-model.png",
    images: [
      "/cream-bubble-dress-model.png"
    ],
    whatsappText: "Hi! The Cream Bubble Dress (KES 2,200) looks perfect for me. Is it available?",
    colors: ["Cream", "Ivory", "Off-White"],
    sizes: ["S", "M", "L"],
    category: "Casual Wear",
    description: "Soft cream dress perfect for daytime events and casual outings."
  },
  {
    id: 7,
    name: "Royal Purple Bubble Dress",
    price: "KES 2,550",
    image: "/royal-purple-bubble-dress.png",
    images: [
      "/royal-purple-bubble-dress.png"
    ],
    whatsappText: "Hi! I love the Royal Purple Bubble Dress (KES 2,550). Can you tell me about the fit?",
    colors: ["Royal Purple", "Deep Purple"],
    sizes: ["S", "M", "L", "XL"],
    category: "Evening Wear",
    description: "Regal purple dress that exudes elegance and sophistication."
  },
  {
    id: 8,
    name: "Coral Pink Bubble Dress",
    price: "KES 2,350",
    image: "/coral-pink-bubble-dress-model.png",
    images: [
      "/coral-pink-bubble-dress-model.png"
    ],
    whatsappText: "Hi! The Coral Pink Bubble Dress (KES 2,350) is beautiful. What sizes are in stock?",
    featured: true,
    colors: ["Coral Pink", "Salmon Pink"],
    sizes: ["S", "M", "L"],
    category: "Casual Wear",
    description: "Vibrant coral pink dress that brightens up any occasion."
  }
]

export function getProducts(): Product[] {
  return products
}

export function getFeaturedProducts(): Product[] {
  return products.filter(product => product.featured)
}

export function getProductById(id: number): Product | undefined {
  return products.find(product => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(product => product.category === category)
}
