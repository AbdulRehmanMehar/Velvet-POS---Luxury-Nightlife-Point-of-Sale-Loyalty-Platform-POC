import { create } from 'zustand'

export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  image?: string
}

export interface CartItem extends MenuItem {
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  customerId?: string
  customerName?: string
  loyaltyPoints?: number
  status: 'pending' | 'completed' | 'cancelled'
  timestamp: Date
  venueId: string
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  loyaltyPoints: number
  totalSpent: number
  visits: number
}

interface POSState {
  cart: CartItem[]
  currentCustomer: Customer | null
  addToCart: (item: MenuItem) => void
  removeFromCart: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  setCustomer: (customer: Customer | null) => void
  getTotalAmount: () => number
}

export const usePOSStore = create<POSState>((set, get) => ({
  cart: [],
  currentCustomer: null,
  
  addToCart: (item) => {
    const cart = get().cart
    const existingItem = cart.find((i) => i.id === item.id)
    
    if (existingItem) {
      set({
        cart: cart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      })
    } else {
      set({ cart: [...cart, { ...item, quantity: 1 }] })
    }
  },
  
  removeFromCart: (itemId) => {
    set({ cart: get().cart.filter((item) => item.id !== itemId) })
  },
  
  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(itemId)
      return
    }
    
    set({
      cart: get().cart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ),
    })
  },
  
  clearCart: () => {
    set({ cart: [], currentCustomer: null })
  },
  
  setCustomer: (customer) => {
    set({ currentCustomer: customer })
  },
  
  getTotalAmount: () => {
    return get().cart.reduce((total, item) => total + item.price * item.quantity, 0)
  },
}))
