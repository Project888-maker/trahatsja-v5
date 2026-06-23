'use client'

import { X, Trash2, ShoppingBag } from 'lucide-react'
import { type Product } from './product-card'

export interface CartItem extends Product {
  quantity: number
}

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onRemove: (id: string) => void
  onUpdateQty: (id: string, qty: number) => void
}

export default function CartSidebar({ isOpen, onClose, items, onRemove, onUpdateQty }: CartSidebarProps) {
  const total = items.reduce((acc, item) => {
    const price = parseFloat(item.price.replace('£', ''))
    return acc + price * item.quantity
  }, 0)

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-[#0a0a0a]/70 backdrop-blur-sm transition-opacity duration-400 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] z-50 bg-[#111111] border-l border-[#2a2a2a] flex flex-col cart-sidebar ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#2a2a2a]">
          <div>
            <p className="text-[#c9a84c] font-serif text-[9px] tracking-[0.45em] uppercase mb-1">Your</p>
            <h2 className="font-serif font-bold text-[#f5f0e8] text-xl tracking-wide">Shopping Bag</h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#888888] hover:text-[#c9a84c] transition-colors p-1"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
              <ShoppingBag size={48} className="text-[#2a2a2a]" />
              <div>
                <p className="font-serif text-[#f5f0e8]/60 text-base mb-2">Your bag is empty</p>
                <p className="font-serif italic text-[#888888] text-sm">Discover our collection below</p>
              </div>
              <button
                onClick={onClose}
                className="border border-[#c9a84c]/60 text-[#c9a84c] font-serif text-[10px] tracking-[0.3em] uppercase px-8 py-3 hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-colors duration-300"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-[#2a2a2a] last:border-0">
                {/* Thumbnail */}
                <div className="w-20 h-24 flex-shrink-0 bg-[#1a1a1a] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-serif text-[#f5f0e8] text-sm leading-tight mb-1">{item.name}</p>
                    <p className="font-serif text-[#c9a84c] text-sm font-semibold">{item.price}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity */}
                    <div className="flex items-center border border-[#2a2a2a]">
                      <button
                        onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-[#888888] hover:text-[#c9a84c] transition-colors font-serif"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center font-serif text-[#f5f0e8] text-sm border-x border-[#2a2a2a]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-[#888888] hover:text-[#c9a84c] transition-colors font-serif"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-[#888888] hover:text-red-400 transition-colors"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-[#2a2a2a] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-serif text-[#888888] text-xs tracking-[0.2em] uppercase">Subtotal</span>
              <span className="font-serif text-[#f5f0e8] text-lg font-semibold">£{total.toFixed(2)}</span>
            </div>
            <p className="font-serif italic text-[#888888] text-[11px] text-center">
              Shipping & taxes calculated at checkout
            </p>
            <button className="w-full bg-[#c9a84c] text-[#0a0a0a] font-serif text-xs tracking-[0.3em] uppercase py-4 hover:bg-[#e2c47a] transition-colors duration-300 font-bold">
              Proceed to Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full border border-[#2a2a2a] text-[#888888] font-serif text-xs tracking-[0.2em] uppercase py-3 hover:border-[#c9a84c]/40 hover:text-[#c9a84c] transition-colors duration-300"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
