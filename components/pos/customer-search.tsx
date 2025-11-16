'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockCustomers } from '@/lib/mock-data'
import { Customer } from '@/lib/store'
import { Search, X, Award } from 'lucide-react'

interface CustomerSearchProps {
  onSelectCustomer: (customer: Customer | null) => void
  currentCustomer: Customer | null
}

export function CustomerSearch({ onSelectCustomer, currentCustomer }: CustomerSearchProps) {
  const [search, setSearch] = useState('')
  const [showResults, setShowResults] = useState(false)

  const filteredCustomers = mockCustomers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search) ||
      customer.email.toLowerCase().includes(search.toLowerCase())
  )

  if (currentCustomer) {
    return (
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-lg text-gray-900">{currentCustomer.name}</h3>
              </div>
              <p className="text-sm text-gray-700 font-medium">{currentCustomer.email}</p>
              <div className="mt-2 flex gap-4 text-sm">
                <span className="text-purple-700 font-bold">
                  {currentCustomer.loyaltyPoints} points
                </span>
                <span className="text-gray-700 font-semibold">
                  {currentCustomer.visits} visits
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSelectCustomer(null)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search customer by name, phone, or email..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setShowResults(true)
          }}
          onFocus={() => setShowResults(true)}
          className="w-full pl-10 pr-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white text-gray-900 placeholder:text-gray-500"
        />
      </div>

      {showResults && search && (
        <Card className="absolute z-10 w-full mt-2 max-h-80 overflow-auto">
          <CardContent className="p-2">
            {filteredCustomers.length > 0 ? (
              <div className="space-y-1">
                {filteredCustomers.map((customer) => (
                  <button
                    key={customer.id}
                    onClick={() => {
                      onSelectCustomer(customer)
                      setSearch('')
                      setShowResults(false)
                    }}
                    className="w-full text-left p-3 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="font-bold text-gray-900">{customer.name}</div>
                    <div className="text-sm text-gray-700">{customer.email}</div>
                    <div className="text-sm text-purple-700 font-semibold">
                      {customer.loyaltyPoints} points • {customer.visits} visits
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-gray-500">
                No customers found
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
