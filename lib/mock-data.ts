import { MenuItem, Customer, Order } from './store'

export const mockMenuItems: MenuItem[] = [
  // Cocktails
  {
    id: '1',
    name: 'Velvet Martini',
    price: 18,
    category: 'Cocktails',
    image: '🍸',
  },
  {
    id: '2',
    name: 'Midnight Old Fashioned',
    price: 16,
    category: 'Cocktails',
    image: '🥃',
  },
  {
    id: '3',
    name: 'Neon Mojito',
    price: 14,
    category: 'Cocktails',
    image: '🍹',
  },
  {
    id: '4',
    name: 'Purple Haze',
    price: 15,
    category: 'Cocktails',
    image: '🍷',
  },
  // Premium Spirits
  {
    id: '5',
    name: 'Grey Goose Vodka',
    price: 95,
    category: 'Bottles',
    image: '🍾',
  },
  {
    id: '6',
    name: 'Clase Azul Tequila',
    price: 450,
    category: 'Bottles',
    image: '🍾',
  },
  {
    id: '7',
    name: 'Don Julio 1942',
    price: 280,
    category: 'Bottles',
    image: '🍾',
  },
  // Wine
  {
    id: '8',
    name: 'Dom Pérignon',
    price: 350,
    category: 'Champagne',
    image: '🍾',
  },
  {
    id: '9',
    name: 'Moët & Chandon',
    price: 120,
    category: 'Champagne',
    image: '🥂',
  },
  // Beer
  {
    id: '10',
    name: 'Craft IPA',
    price: 9,
    category: 'Beer',
    image: '🍺',
  },
  {
    id: '11',
    name: 'Premium Lager',
    price: 8,
    category: 'Beer',
    image: '🍺',
  },
  // VIP Services
  {
    id: '12',
    name: 'VIP Table Service',
    price: 500,
    category: 'Services',
    image: '✨',
  },
  {
    id: '13',
    name: 'Bottle Presentation',
    price: 150,
    category: 'Services',
    image: '🎉',
  },
]

export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    name: 'Marcus Chen',
    email: 'marcus@example.com',
    phone: '+1 (555) 123-4567',
    loyaltyPoints: 2850,
    totalSpent: 4200,
    visits: 24,
  },
  {
    id: 'c2',
    name: 'Isabella Rodriguez',
    email: 'isabella@example.com',
    phone: '+1 (555) 234-5678',
    loyaltyPoints: 5420,
    totalSpent: 8900,
    visits: 42,
  },
  {
    id: 'c3',
    name: 'James Wilson',
    email: 'james@example.com',
    phone: '+1 (555) 345-6789',
    loyaltyPoints: 1200,
    totalSpent: 1800,
    visits: 12,
  },
  {
    id: 'c4',
    name: 'Sofia Patel',
    email: 'sofia@example.com',
    phone: '+1 (555) 456-7890',
    loyaltyPoints: 3650,
    totalSpent: 5500,
    visits: 31,
  },
]

export const mockOrders: Order[] = [
  {
    id: 'ord1',
    items: [
      { ...mockMenuItems[0], quantity: 2 },
      { ...mockMenuItems[4], quantity: 1 },
    ],
    total: 131,
    customerId: 'c1',
    customerName: 'Marcus Chen',
    loyaltyPoints: 131,
    status: 'completed',
    timestamp: new Date(Date.now() - 3600000),
    venueId: 'venue1',
  },
  {
    id: 'ord2',
    items: [
      { ...mockMenuItems[7], quantity: 1 },
      { ...mockMenuItems[11], quantity: 1 },
    ],
    total: 850,
    customerId: 'c2',
    customerName: 'Isabella Rodriguez',
    loyaltyPoints: 850,
    status: 'completed',
    timestamp: new Date(Date.now() - 7200000),
    venueId: 'venue1',
  },
]

export const mockVenue = {
  id: 'venue1',
  name: 'Velvet Nightclub',
  address: '123 Downtown Street, Los Angeles, CA 90028',
  phone: '+1 (555) 999-8888',
  email: 'contact@velvetnightclub.com',
}

export const mockStats = {
  todayRevenue: 12500,
  todayOrders: 87,
  activeCustomers: 342,
  averageOrderValue: 143.68,
  loyaltyPointsIssued: 12500,
  topSeller: 'Velvet Martini',
}
