'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockStats, mockOrders, mockCustomers, mockVenue } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'
import {
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  Award,
  Store,
  CreditCard,
  ArrowRight
} from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Velvet Dashboard</h1>
            <p className="text-gray-800 font-semibold">{mockVenue.name}</p>
          </div>
          <Link href="/pos">
            <Button size="lg" className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Open POS
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
              <DollarSign className="w-5 h-5 opacity-80" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{formatCurrency(mockStats.todayRevenue)}</div>
              <p className="text-xs opacity-80 mt-1">+12% from yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Orders Today</CardTitle>
              <ShoppingBag className="w-5 h-5 opacity-80" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.todayOrders}</div>
              <p className="text-xs opacity-80 mt-1">+5 from last hour</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
              <Users className="w-5 h-5 opacity-80" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{mockStats.activeCustomers}</div>
              <p className="text-xs opacity-80 mt-1">Loyalty members</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="w-5 h-5 opacity-80" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{formatCurrency(mockStats.averageOrderValue)}</div>
              <p className="text-xs opacity-80 mt-1">+8% this week</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <ShoppingBag className="w-5 h-5" />
                Recent Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div key={order.id} className="p-4 bg-gray-100 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-900">{order.customerName}</p>
                        <p className="text-sm text-gray-700 font-medium">{formatDate(order.timestamp)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-purple-700">{formatCurrency(order.total)}</p>
                        <p className="text-xs text-green-700 font-bold">+{order.loyaltyPoints} points</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-800 font-medium">
                      {order.items.map((item, i) => (
                        <span key={i}>
                          {item.quantity}x {item.name}
                          {i < order.items.length - 1 && ', '}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Customers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Award className="w-5 h-5" />
                Top Loyalty Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockCustomers
                  .sort((a, b) => b.loyaltyPoints - a.loyaltyPoints)
                  .slice(0, 4)
                  .map((customer, index) => (
                    <div key={customer.id} className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg border border-gray-200">
                      <div className="flex items-center justify-center w-10 h-10 bg-purple-200 text-purple-900 rounded-full font-bold">
                        #{index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">{customer.name}</p>
                        <p className="text-sm text-gray-700 font-semibold">{customer.visits} visits</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-purple-700">{customer.loyaltyPoints}</p>
                        <p className="text-xs text-gray-700 font-semibold">points</p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Venue Info */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Store className="w-5 h-5" />
                Venue Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-700 font-semibold">Venue Name</p>
                    <p className="font-bold text-gray-900">{mockVenue.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 font-semibold">Address</p>
                    <p className="font-bold text-gray-900">{mockVenue.address}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-700 font-semibold">Phone</p>
                    <p className="font-bold text-gray-900">{mockVenue.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 font-semibold">Email</p>
                    <p className="font-bold text-gray-900">{mockVenue.email}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-purple-100 rounded-lg border-2 border-purple-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-purple-900">Top Seller Today</p>
                    <p className="text-2xl font-bold text-purple-800">{mockStats.topSeller}</p>
                  </div>
                  <Award className="w-12 h-12 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
