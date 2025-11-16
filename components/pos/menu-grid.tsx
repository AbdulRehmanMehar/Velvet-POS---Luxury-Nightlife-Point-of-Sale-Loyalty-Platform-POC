'use client'

import { MenuItem } from '@/lib/store'
import { cn, formatCurrency } from '@/lib/utils'

interface MenuGridProps {
  items: MenuItem[]
  onSelectItem: (item: MenuItem) => void
  selectedCategory?: string
}

export function MenuGrid({ items, onSelectItem, selectedCategory }: MenuGridProps) {
  const filteredItems = selectedCategory
    ? items.filter((item) => item.category === selectedCategory)
    : items

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelectItem(item)}
          className={cn(
            "flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all hover:shadow-lg hover:scale-105",
            "bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 hover:border-purple-400"
          )}
        >
          <div className="text-4xl mb-3">{item.image}</div>
          <h3 className="font-semibold text-gray-900 text-center mb-1">{item.name}</h3>
          <p className="text-sm text-gray-500 mb-2">{item.category}</p>
          <p className="text-lg font-bold text-purple-600">{formatCurrency(item.price)}</p>
        </button>
      ))}
    </div>
  )
}
