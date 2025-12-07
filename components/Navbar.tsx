'use client'

import { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaGlobe } from 'react-icons/fa'
import { useLanguage } from '@/context/LanguageContext'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { dict, language, toggleLanguage } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: dict.header.home, href: '#home' },
    { name: dict.header.whyUs, href: '#why-buy' },
    { name: dict.header.gallery, href: '#gallery' },
    { name: dict.header.units, href: '#available-units' },
  ]

  const scrollToSection = (href: string) => {
    if (href === '#contact-form') {
      const element = document.getElementById('contact-form')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
        ? 'bg-[#003da6] shadow-lg'
        : 'bg-transparent'
        }`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="text-xl md:text-2xl font-bold text-white">
              Logo
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className="text-white hover:text-primary-200 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-white hover:text-primary-200 px-3 py-2 text-sm font-medium transition-colors duration-200"
            >
              <FaGlobe />
              {language === 'ar' ? 'English' : 'عربي'}
            </button>

            <button
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#contact-form')
              }}
              className="bg-white text-[#003da6] hover:bg-gray-100 px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              {dict.header.callUs}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="text-white hover:text-primary-200 p-2"
            >
              {language === 'ar' ? 'EN' : 'AR'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#003da6] border-t border-white/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className="block px-3 py-2 text-white hover:bg-white/10 rounded-md text-base font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#contact-form')
              }}
              className={`w-full px-3 py-2 bg-white text-[#003da6] hover:bg-gray-100 rounded-md font-semibold text-base transition-colors mt-2 ${language === 'ar' ? 'text-right' : 'text-left'
                }`}
            >
              {dict.header.callUs}
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}








