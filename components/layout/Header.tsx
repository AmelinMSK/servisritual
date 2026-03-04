'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '/',          label: 'Главная' },
  { href: '/#services', label: 'Услуги' },
  { href: '/about',     label: 'О нас' },
  { href: '/articles',  label: 'Статьи' },
  { href: '/faq',       label: 'FAQ' },
  { href: '/shop',      label: 'Магазин' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setIsOpen(false) }, [pathname])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#080810]/95 backdrop-blur-md border-b border-[#1e2a4a]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-20">

          <Link href="/" className="flex flex-col">
            <span className="font-serif text-xl text-gradient-gold leading-none tracking-wide">
              Сервис Ритуал
            </span>
            <span className="text-[#8a8a9a] text-[10px] tracking-[0.25em] uppercase mt-0.5 leading-tight">
              Ритуальные услуги<br />Москва и Московская область
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}
                className={`text-xs tracking-[0.15em] uppercase transition-colors duration-200 ${
                  pathname === href ? 'text-[#c9a84c]' : 'text-[#8a8a9a] hover:text-[#c9a84c]'
                }`}>
                {label}
              </Link>
            ))}
          </nav>

          <a href="tel:+79777455305" className="hidden lg:flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-full border border-[#c9a84c]/30 flex items-center justify-center group-hover:border-[#c9a84c] transition-all duration-300">
              <Phone size={14} className="text-[#c9a84c]" />
            </span>
            <div className="flex flex-col">
              <span className="text-[10px] text-[#8a8a9a] tracking-[0.2em] uppercase">Круглосуточно</span>
              <span className="text-[#e8e6e0] text-sm group-hover:text-[#c9a84c] transition-colors">
                +7 (977) 745-53-05
              </span>
            </div>
          </a>

          <button onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-[#8a8a9a] hover:text-[#c9a84c] transition-colors">
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-[#080810]/98 border-t border-[#1e2a4a] px-6 py-6">
          <nav className="flex flex-col gap-1 mb-6">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}
                className={`py-3 text-sm tracking-[0.15em] uppercase border-b border-[#1e2a4a]/50 transition-colors ${
                  pathname === href ? 'text-[#c9a84c]' : 'text-[#8a8a9a] hover:text-[#c9a84c]'
                }`}>
                {label}
              </Link>
            ))}
          </nav>
          <a href="tel:+79777455305" className="flex items-center gap-3">
            <Phone size={16} className="text-[#c9a84c]" />
            <div>
              <div className="text-[10px] text-[#8a8a9a] tracking-[0.2em] uppercase">Круглосуточно</div>
              <div className="text-[#e8e6e0]">+7 (977) 745-53-05</div>
            </div>
          </a>
        </div>
      </div>
    </header>
  )
}
