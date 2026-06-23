import { Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-serif font-bold text-[#c9a84c] text-2xl tracking-[0.3em] mb-4">TRAHATSJA</p>
            <div className="h-px w-8 bg-[#c9a84c] mb-4" />
            <p className="font-serif italic text-[#888888] text-sm leading-relaxed max-w-xs">
              Luxury intimates crafted with intention. Worn with confidence.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-[#888888] hover:border-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors"
              >
                <Instagram size={15} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-[#888888] hover:border-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="font-serif text-[#f5f0e8] text-[10px] tracking-[0.35em] uppercase mb-5">Shop</p>
            <ul className="flex flex-col gap-3">
              {['Women', 'Men', 'New Arrivals', 'Gift Sets', 'Sale'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-serif text-[#888888] text-sm hover:text-[#c9a84c] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="font-serif text-[#f5f0e8] text-[10px] tracking-[0.35em] uppercase mb-5">Help</p>
            <ul className="flex flex-col gap-3">
              {['Sizing Guide', 'Shipping & Returns', 'Care Instructions', 'Privacy Policy', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-serif text-[#888888] text-sm hover:text-[#c9a84c] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#2a2a2a] mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-[#444444] text-xs tracking-wide">
            © 2026 TRAHATSJA. All rights reserved.
          </p>
          <p className="font-serif italic text-[#444444] text-xs">
            Wear Your Confidence
          </p>
          <div className="flex items-center gap-6">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="font-serif text-[#444444] text-xs tracking-wide hover:text-[#c9a84c] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
