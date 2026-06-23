export default function BrandStory() {
  const pillars = [
    {
      number: '01',
      title: 'Craftsmanship',
      body: 'Every piece is constructed from the finest European fabrics — hand-selected silks, French lace, and organic cottons that age with grace.',
    },
    {
      number: '02',
      title: 'Intention',
      body: 'We design for the quiet moments — the morning ritual, the evening undress. Intimacy begins with how you dress for yourself.',
    },
    {
      number: '03',
      title: 'Confidence',
      body: 'TRAHATSJA exists at the intersection of luxury and self-expression. What you wear beneath is the foundation of everything.',
    },
  ]

  return (
    <section id="story" className="py-28 px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#c9a84c] font-serif text-[10px] tracking-[0.5em] uppercase mb-4">Who We Are</p>
          <h2 className="font-serif font-bold text-[#f5f0e8] text-4xl md:text-5xl tracking-wide mb-6">Our Story</h2>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-16 bg-[#c9a84c]/60" />
            <div className="w-1.5 h-1.5 bg-[#c9a84c] rotate-45" />
            <div className="h-px w-16 bg-[#c9a84c]/60" />
          </div>
          <p className="font-serif italic text-[#f5f0e8]/60 text-base max-w-xl mx-auto leading-relaxed tracking-wide">
            Born from a belief that luxury should be felt, not only seen — TRAHATSJA is intimacy elevated to art.
          </p>
        </div>

        {/* Story text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 items-center">
          <div>
            <p className="font-serif text-[#f5f0e8]/70 text-base leading-relaxed mb-6">
              Founded in London by designers with roots in Parisian atelier culture and Milanese textile heritage, TRAHATSJA was conceived as a response to a world that had forgotten the value of what is worn closest to the skin.
            </p>
            <p className="font-serif text-[#f5f0e8]/70 text-base leading-relaxed mb-6">
              We source exclusively from small European mills that share our commitment to sustainability and quiet excellence. No fast fashion. No compromises.
            </p>
            <p className="font-serif italic text-[#c9a84c] text-lg">
              &ldquo;Confidence is not worn on the surface — it begins beneath.&rdquo;
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-px bg-[#2a2a2a]">
            {[
              { value: '2019', label: 'Founded' },
              { value: '14', label: 'Countries Shipped' },
              { value: '100%', label: 'Sustainable Fabrics' },
              { value: '4K+', label: 'Happy Clients' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0d0d0d] p-8 text-center">
                <p className="font-serif font-bold text-[#c9a84c] text-3xl mb-2">{stat.value}</p>
                <p className="font-serif text-[#888888] text-[10px] tracking-[0.3em] uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2a2a2a]">
          {pillars.map((pillar) => (
            <div key={pillar.number} className="bg-[#0d0d0d] p-8">
              <p className="font-serif text-[#c9a84c]/40 text-4xl font-bold mb-4">{pillar.number}</p>
              <div className="h-px w-8 bg-[#c9a84c] mb-4" />
              <h3 className="font-serif font-bold text-[#f5f0e8] text-lg tracking-wide mb-3">{pillar.title}</h3>
              <p className="font-serif text-[#888888] text-sm leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
