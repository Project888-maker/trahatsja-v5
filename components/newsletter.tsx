'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section className="py-24 px-6 bg-[#111111] border-y border-[#2a2a2a]">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-[#c9a84c] font-serif text-[10px] tracking-[0.5em] uppercase mb-4">Insider Access</p>
        <h2 className="font-serif font-bold text-[#f5f0e8] text-3xl md:text-4xl tracking-wide mb-4">
          Join the Inner Circle
        </h2>
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-[#c9a84c]/60" />
          <div className="w-1 h-1 bg-[#c9a84c] rotate-45" />
          <div className="h-px w-12 bg-[#c9a84c]/60" />
        </div>
        <p className="font-serif italic text-[#f5f0e8]/50 text-sm mb-10 leading-relaxed">
          Early access to new collections, exclusive offers, and stories of quiet luxury — delivered directly to you.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border border-[#c9a84c] flex items-center justify-center">
              <Check size={20} className="text-[#c9a84c]" />
            </div>
            <p className="font-serif text-[#f5f0e8] text-base">Welcome to the inner circle.</p>
            <p className="font-serif italic text-[#888888] text-sm">You&apos;ll hear from us soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                placeholder="Your email address"
                className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] text-[#f5f0e8] font-serif text-sm px-5 py-4 placeholder:text-[#444444] focus:outline-none focus:border-[#c9a84c]/60 transition-colors"
                aria-describedby={error ? 'newsletter-error' : undefined}
              />
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a0a0a] font-serif text-[10px] tracking-[0.3em] uppercase px-8 py-4 hover:bg-[#e2c47a] transition-colors duration-300 whitespace-nowrap"
              >
                Subscribe
                <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            {error && (
              <p id="newsletter-error" role="alert" className="font-serif text-red-400 text-xs mt-3">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
