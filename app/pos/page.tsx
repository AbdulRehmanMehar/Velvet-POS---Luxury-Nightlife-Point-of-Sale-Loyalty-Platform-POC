'use client'

import { useState } from 'react'
import { MenuGrid } from '@/components/pos/menu-grid'
import { Cart } from '@/components/pos/cart'
import { CategoryFilter } from '@/components/pos/category-filter'
import { CustomerSearch } from '@/components/pos/customer-search'
import { mockMenuItems } from '@/lib/mock-data'
import { usePOSStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Home } from 'lucide-react'
import Link from 'next/link'

export default function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const { addToCart, clearCart, setCustomer, currentCustomer, getTotalAmount } = usePOSStore()

  const handleCheckout = () => {
    setShowSuccess(true)
    setTimeout(() => {
      clearCart()
      setShowSuccess(false)
    }, 2000)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <CheckCircle2 className="w-24 h-24 text-green-500 mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Completed!</h2>
          <p className="text-gray-600 mb-4">
            {currentCustomer && `${currentCustomer.name} earned ${Math.floor(getTotalAmount())} loyalty points`}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Velvet POS</h1>
            <p className="text-gray-700 font-medium">Point of Sale System</p>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" className="flex items-center gap-2 border-gray-400 text-gray-900 hover:bg-gray-100 font-semibold">
              <Home className="w-4 h-4" />
              Dashboard
            </Button>
          </Link>
        </div>

        {/* Customer Search */}
        <div className="mb-6">
          <CustomerSearch
            currentCustomer={currentCustomer}
            onSelectCustomer={setCustomer}
          />
        </div>

        {/* Main POS Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu Section */}
          <div className="lg:col-span-2 space-y-6">
            <CategoryFilter
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
            <MenuGrid
              items={mockMenuItems}
              onSelectItem={addToCart}
              selectedCategory={selectedCategory}
            />
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <Cart onCheckout={handleCheckout} />
          </div>
        </div>
      </div>
    </div>
  )
}
