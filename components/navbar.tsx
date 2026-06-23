'use client'

import { useState, useEffect } from 'react'
import { ShoppingBag, Menu, X } from 'lucide-react'

interface NavbarProps {
  cartCount: number
  onCartOpen: () => void
}

export default function Navbar({ cartCount, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'WOMEN', href: '#women' },
    { label: 'MEN', href: '#men' },
    { label: 'OUR STORY', href: '#story' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#2a2a2a]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              className="text-[#c9a84c] font-serif font-bold text-xl tracking-[0.3em] hover:text-[#e2c47a] transition-colors"
            >
              TRAHATSJA
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[#f5f0e8] font-serif text-xs tracking-[0.2em] hover:text-[#c9a84c] transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Cart icon */}
            <div className="flex items-center gap-4">
              <button
                onClick={onCartOpen}
                className="relative text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300"
                aria-label={`Open cart, ${cartCount} items`}
              >
                <ShoppingBag size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#c9a84c] text-[#0a0a0a] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden text-[#f5f0e8] hover:text-[#c9a84c] transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#0a0a0a] border-t border-[#2a2a2a] px-6 py-6 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[#f5f0e8] font-serif text-sm tracking-[0.25em] hover:text-[#c9a84c] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
