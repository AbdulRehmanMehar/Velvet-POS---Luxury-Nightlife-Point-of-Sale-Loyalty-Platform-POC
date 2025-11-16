'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const categories = ['All', 'Cocktails', 'Bottles', 'Champagne', 'Beer', 'Services']

interface CategoryFilterProps {
  selected: string
  onSelect: (category: string) => void
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selected === category ? 'default' : 'outline'}
          onClick={() => onSelect(category === 'All' ? '' : category)}
          className={cn(
            "whitespace-nowrap font-semibold",
            selected === category ? "bg-purple-600 hover:bg-purple-700 text-white" : "border-gray-400 text-gray-900 hover:bg-gray-100"
          )}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
