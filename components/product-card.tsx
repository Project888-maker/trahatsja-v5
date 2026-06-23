'use client'

import { useState } from 'react'
import { Plus, Check } from 'lucide-react'

export interface Product {
  id: string
  name: string
  price: string
  image: string
  category: 'women' | 'men'
}

interface ProductCardProps {
  product: Product
  onAddToBag: (product: Product) => void
}

export default function ProductCard({ product, onAddToBag }: ProductCardProps) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    onAddToBag(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <article className="group flex flex-col bg-[#111111] border border-[#2a2a2a] hover:border-[#c9a84c]/50 transition-all duration-500 overflow-hidden">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-[#1a1a1a]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-[#c9a84c]/0 group-hover:bg-[#c9a84c]/5 transition-colors duration-500" />

        {/* Category tag */}
        <div className="absolute top-4 left-4">
          <span className="text-[#c9a84c] font-serif text-[9px] tracking-[0.35em] uppercase bg-[#0a0a0a]/80 px-2 py-1">
            {product.category === 'women' ? 'Women' : 'Men'}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-4 p-6">
        {/* Thin gold rule */}
        <div className="h-px w-8 bg-[#c9a84c]" />

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-[#f5f0e8] text-base leading-tight tracking-wide">
            {product.name}
          </h3>
          <span className="font-serif text-[#c9a84c] text-base font-semibold whitespace-nowrap">
            {product.price}
          </span>
        </div>

        <button
          onClick={handleAdd}
          className={`group/btn flex items-center justify-center gap-2 w-full py-3 font-serif text-[10px] tracking-[0.3em] uppercase transition-all duration-300 ${
            added
              ? 'bg-[#c9a84c] text-[#0a0a0a]'
              : 'border border-[#c9a84c]/60 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#0a0a0a] hover:border-[#c9a84c]'
          }`}
          aria-label={`Add ${product.name} to bag`}
        >
          {added ? (
            <>
              <Check size={12} />
              ADDED
            </>
          ) : (
            <>
              <Plus size={12} />
              ADD TO BAG
            </>
          )}
        </button>
      </div>
    </article>
  )
}
