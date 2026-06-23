'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import ProductSections from '@/components/product-sections'
import CartSidebar, { type CartItem } from '@/components/cart-sidebar'
import BrandStory from '@/components/brand-story'
import Newsletter from '@/components/newsletter'
import Footer from '@/components/footer'
import { type Product } from '@/components/product-card'

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)

  const handleAddToBag = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  const handleRemove = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleUpdateQty = (id: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    )
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar
        cartCount={totalCartCount}
        onCartOpen={() => setCartOpen(true)}
      />

      <Hero />

      <ProductSections onAddToBag={handleAddToBag} />

      <BrandStory />

      <Newsletter />

      <Footer />

      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={handleRemove}
        onUpdateQty={handleUpdateQty}
      />
    </main>
  )
}
