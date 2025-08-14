"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Package } from "lucide-react"

interface InventoryItem {
  size: string
  color: string
  stock: number
  sku?: string
}

interface InventoryManagerProps {
  sizes: string[]
  colors: string[]
  inventory: { [key: string]: number }
  onInventoryChange: (inventory: { [key: string]: number }) => void
}

export function InventoryManager({ sizes, colors, inventory, onInventoryChange }: InventoryManagerProps) {
  const [newSize, setNewSize] = useState("")
  const [newColor, setNewColor] = useState("")

  const getInventoryKey = (size: string, color: string) => `${size}-${color}`

  const updateStock = (size: string, color: string, change: number) => {
    const key = getInventoryKey(size, color)
    const currentStock = inventory[key] || 0
    const newStock = Math.max(0, currentStock + change)

    onInventoryChange({
      ...inventory,
      [key]: newStock,
    })
  }

  const setStock = (size: string, color: string, stock: number) => {
    const key = getInventoryKey(size, color)
    onInventoryChange({
      ...inventory,
      [key]: Math.max(0, stock),
    })
  }

  const getTotalStock = () => {
    return Object.values(inventory).reduce((total, stock) => total + stock, 0)
  }

  const getLowStockItems = () => {
    return Object.entries(inventory).filter(([_, stock]) => stock <= 2 && stock > 0)
  }

  const getOutOfStockItems = () => {
    return Object.entries(inventory).filter(([_, stock]) => stock === 0)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-charcoal font-playfair">Inventory Management</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <Package className="w-4 h-4 mr-1 text-green-500" />
            <span>Total: {getTotalStock()}</span>
          </div>
          {getLowStockItems().length > 0 && <Badge variant="destructive">{getLowStockItems().length} Low Stock</Badge>}
        </div>
      </div>

      {/* Stock Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{getTotalStock()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{getLowStockItems().length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{getOutOfStockItems().length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Stock by Size & Color</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 font-medium">Size</th>
                  {colors.map((color) => (
                    <th key={color} className="text-center py-2 px-3 font-medium min-w-[120px]">
                      {color}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map((size) => (
                  <tr key={size} className="border-b">
                    <td className="py-3 px-3 font-medium">{size}</td>
                    {colors.map((color) => {
                      const key = getInventoryKey(size, color)
                      const stock = inventory[key] || 0
                      return (
                        <td key={color} className="py-3 px-3">
                          <div className="flex items-center justify-center space-x-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => updateStock(size, color, -1)}
                              disabled={stock === 0}
                              className="w-8 h-8 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>

                            <Input
                              type="number"
                              value={stock}
                              onChange={(e) => setStock(size, color, Number.parseInt(e.target.value) || 0)}
                              className="w-16 text-center"
                              min="0"
                            />

                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => updateStock(size, color, 1)}
                              className="w-8 h-8 p-0"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>

                          {stock <= 2 && stock > 0 && (
                            <div className="text-xs text-orange-600 text-center mt-1">Low</div>
                          )}
                          {stock === 0 && <div className="text-xs text-red-600 text-center mt-1">Out</div>}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Low Stock Alerts */}
      {getLowStockItems().length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-base text-orange-800">Low Stock Alert</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {getLowStockItems().map(([key, stock]) => {
                const [size, color] = key.split("-")
                return (
                  <div key={key} className="flex justify-between items-center text-sm">
                    <span>
                      {size} - {color}
                    </span>
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                      {stock} left
                    </Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
