'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Speakers', href: '#speakers' },
  { name: 'Schedule', href: '#schedule' },
  { name: 'Venue', href: '#venue' },
  { name: 'Register', href: '#register' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 ${
        isScrolled ? 'bg-[#040404]/95 border-b border-[#111]' : 'bg-transparent'
      } backdrop-blur-sm`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between text-white">
          <a href="#home" className="font-black text-xl tracking-[0.2em] uppercase text-[#b11226]">
            Hustle Hour
          </a>
          <ul className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-300">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="px-2 py-1 border-b-2 border-transparent hover:border-[#b11226] hover:text-white"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="md:hidden p-2 border border-[#1f1f1f] rounded-md text-white"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {isMobileOpen && (
        <div className="md:hidden bg-[#040404] border-t border-[#121212]">
          <ul className="flex flex-col px-4 py-3 text-white">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-3 border-b border-[#111111] last:border-none"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

