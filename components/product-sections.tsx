'use client'

import ProductCard, { type Product } from './product-card'

const womenProducts: Product[] = [
  {
    id: 'w1',
    name: 'Black Lace Set',
    price: '£89',
    image: 'https://v3b.fal.media/files/b/0a9f80ce/YZJ1RmH5cD8ggv7tpzNcI_84494383491949e28e7259af02d4d934.jpg',
    category: 'women',
  },
  {
    id: 'w2',
    name: 'Satin Bodysuit',
    price: '£75',
    image: 'https://v3b.fal.media/files/b/0a9f80ce/5E04OoMMXnSy0f3IvngtP_bfd5ea77a2ff4bc5ac74f3dff50478fc.jpg',
    category: 'women',
  },
  {
    id: 'w3',
    name: 'Ivory Brief Set',
    price: '£95',
    image: 'https://v3b.fal.media/files/b/0a9f80d6/ZuolLGIKJtTbN5u0oT-n4_0407ff71ae7f4e4b90e8857706b104b5.jpg',
    category: 'women',
  },
]

const menProducts: Product[] = [
  {
    id: 'm1',
    name: 'Black Boxer Briefs',
    price: '£45',
    image: 'https://v3b.fal.media/files/b/0a9f80ce/K6Cwajkg6R8RbstpvgMqN_6dc37761bd2c48a0be77d02a00f8697b.jpg',
    category: 'men',
  },
  {
    id: 'm2',
    name: 'Ivory Trunks',
    price: '£45',
    image: 'https://v3b.fal.media/files/b/0a9f80d6/KQWIALCpgSHaOnhAOU5NA_03d61f8a871c49a58a1a6c981b2fb982.jpg',
    category: 'men',
  },
]

interface ProductSectionsProps {
  onAddToBag: (product: Product) => void
}

function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle: string }) {
  return (
    <div className="text-center mb-16">
      <p className="text-[#c9a84c] font-serif text-[10px] tracking-[0.5em] uppercase mb-4">{label}</p>
      <h2 className="font-serif font-bold text-[#f5f0e8] text-4xl md:text-5xl tracking-wide mb-6">{title}</h2>
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="h-px w-16 bg-[#c9a84c]/60" />
        <div className="w-1.5 h-1.5 bg-[#c9a84c] rotate-45" />
        <div className="h-px w-16 bg-[#c9a84c]/60" />
      </div>
      <p className="font-serif italic text-[#f5f0e8]/50 text-sm tracking-wider">{subtitle}</p>
    </div>
  )
}

export default function ProductSections({ onAddToBag }: ProductSectionsProps) {
  return (
    <>
      {/* Women Section */}
      <section id="women" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="The Collection"
            title="For Her"
            subtitle="Intimates that honour the feminine form"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {womenProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToBag={onAddToBag} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="flex items-center justify-center py-2 px-6">
        <div className="h-px flex-1 max-w-xs bg-[#2a2a2a]" />
        <div className="mx-6 w-2 h-2 bg-[#c9a84c]/40 rotate-45" />
        <div className="h-px flex-1 max-w-xs bg-[#2a2a2a]" />
      </div>

      {/* Men Section */}
      <section id="men" className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="The Collection"
            title="For Him"
            subtitle="Luxury basics redefined with purpose"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {menProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToBag={onAddToBag} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
