'use client'

import { usePOSStore } from '@/lib/store'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react'

interface CartProps {
  onCheckout: () => void
}

export function Cart({ onCheckout }: CartProps) {
  const { cart, updateQuantity, removeFromCart, getTotalAmount, currentCustomer } = usePOSStore()
  const total = getTotalAmount()

  if (cart.length === 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <ShoppingCart className="w-6 h-6" />
            Cart
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="font-medium">Your cart is empty</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-gray-900">
          <ShoppingCart className="w-6 h-6" />
          Cart ({cart.length})
        </CardTitle>
        {currentCustomer && (
          <div className="text-sm text-gray-700 mt-2 font-medium">
            Customer: <span className="font-bold text-gray-900">{currentCustomer.name}</span>
            <div className="text-purple-700 font-bold">
              {currentCustomer.loyaltyPoints} points available
            </div>
          </div>
        )}
      </CardHeader>
      
      <CardContent className="flex-1 overflow-auto">
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg border border-gray-200">
              <div className="text-2xl">{item.image}</div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm truncate text-gray-900">{item.name}</h4>
                <p className="text-xs text-gray-700 font-medium">{formatCurrency(item.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8 border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-500"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Minus className="w-4 h-4 text-gray-900" />
                </Button>
                <span className="w-8 text-center font-bold text-gray-900">{item.quantity}</span>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8 border-2 border-gray-400 hover:bg-gray-200 hover:border-gray-500"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus className="w-4 h-4 text-gray-900" />
                </Button>
                <Button
                  size="icon"
                  variant="destructive"
                  className="h-8 w-8 bg-red-600 hover:bg-red-700"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 className="w-4 h-4 text-white" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex-col gap-4 border-t pt-6">
        <div className="w-full space-y-2">
          <div className="flex justify-between text-sm font-semibold text-gray-900">
            <span>Subtotal</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold text-gray-900">
            <span>Tax (10%)</span>
            <span>{formatCurrency(total * 0.1)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-2 border-t-2 border-gray-300 text-gray-900">
            <span>Total</span>
            <span className="text-purple-700">{formatCurrency(total * 1.1)}</span>
          </div>
          {currentCustomer && (
            <div className="text-sm text-green-700 text-center font-bold bg-green-50 py-2 rounded-lg">
              +{Math.floor(total)} loyalty points will be earned
            </div>
          )}
        </div>
        <Button onClick={onCheckout} className="w-full" size="lg">
          Complete Order
        </Button>
      </CardFooter>
    </Card>
  )
}
