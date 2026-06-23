'use client'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Hero video background */}
      <video src="https://v3b.fal.media/files/b/0a9f80f2/BFbMPqlbmbN_g3z-56MUz_output.mp4" autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-30" />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/80" />

      {/* Decorative corner lines */}
      <div className="absolute top-32 left-10 w-16 h-16 border-t border-l border-[#c9a84c]/40" />
      <div className="absolute top-32 right-10 w-16 h-16 border-t border-r border-[#c9a84c]/40" />
      <div className="absolute bottom-20 left-10 w-16 h-16 border-b border-l border-[#c9a84c]/40" />
      <div className="absolute bottom-20 right-10 w-16 h-16 border-b border-r border-[#c9a84c]/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <p className="text-[#c9a84c] font-serif text-xs tracking-[0.5em] mb-6 uppercase">
          Luxury Intimates
        </p>

        {/* Main heading */}
        <h1 className="font-serif font-black text-[#f5f0e8] text-6xl md:text-8xl lg:text-[10rem] leading-none tracking-tight mb-2">
          TRAHATSJA
        </h1>

        {/* Thin gold rule */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="h-px w-24 bg-[#c9a84c]" />
          <div className="w-1 h-1 bg-[#c9a84c] rotate-45" />
          <div className="h-px w-24 bg-[#c9a84c]" />
        </div>

        {/* Tagline */}
        <p className="font-serif italic text-[#f5f0e8]/80 text-xl md:text-2xl tracking-[0.1em] mb-12">
          Wear Your Confidence
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#women"
            className="group inline-flex items-center gap-3 bg-[#c9a84c] text-[#0a0a0a] font-serif text-xs tracking-[0.3em] uppercase px-10 py-4 hover:bg-[#e2c47a] transition-colors duration-300"
          >
            SHOP WOMEN
            <span className="w-4 h-px bg-[#0a0a0a] group-hover:w-6 transition-all duration-300" />
          </a>
          <a
            href="#men"
            className="group inline-flex items-center gap-3 border border-[#c9a84c] text-[#c9a84c] font-serif text-xs tracking-[0.3em] uppercase px-10 py-4 hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-colors duration-300"
          >
            SHOP MEN
            <span className="w-4 h-px bg-[#c9a84c] group-hover:bg-[#0a0a0a] group-hover:w-6 transition-all duration-300" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#c9a84c]/60 text-[9px] tracking-[0.4em] font-serif uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#c9a84c]/60 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
