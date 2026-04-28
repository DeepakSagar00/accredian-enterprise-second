'use client'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Partners', href: '#partners' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ' +
        (scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5')
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className={'font-bold text-xl ' + (scrolled ? 'text-gray-900' : 'text-white')}>
            Accredian <span className="text-blue-600">Enterprise</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={'text-sm font-medium transition-colors hover:text-blue-600 ' + (scrolled ? 'text-gray-600' : 'text-white/90')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm font-semibold bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get a Demo
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={'w-5 h-0.5 mb-1 ' + (scrolled ? 'bg-gray-800' : 'bg-white')} />
          <div className={'w-5 h-0.5 mb-1 ' + (scrolled ? 'bg-gray-800' : 'bg-white')} />
          <div className={'w-5 h-0.5 ' + (scrolled ? 'bg-gray-800' : 'bg-white')} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-gray-700 hover:text-blue-600 py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block text-sm font-semibold bg-blue-600 text-white px-5 py-2.5 rounded-lg text-center hover:bg-blue-700 transition-colors"
          >
            Get a Demo
          </a>
        </div>
      )}
    </header>
  )
}
