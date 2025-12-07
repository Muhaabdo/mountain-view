'use client'

import { useLanguage } from '@/context/LanguageContext'
import { FaArrowDown } from 'react-icons/fa'

export default function Hero() {
  const { dict } = useLanguage()

  const scrollToContact = () => {
    const element = document.getElementById('contact-form')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToUnits = () => {
    const element = document.getElementById('available-units')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToNext = () => {
    const element = document.getElementById('why-buy')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
          {dict.hero.title} <span className="text-primary-400">{dict.hero.highlight}</span>
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto text-gray-200 animate-fade-in-up delay-100">
          {dict.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-200">
          <button
            onClick={scrollToUnits}
            className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary-600/30"
          >
            {dict.hero.cta}
          </button>
          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
          >
            {dict.hero.contact}
          </button>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white hover:text-primary-300 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <FaArrowDown className="w-8 h-8 md:w-10 md:h-10" />
      </button>
    </section>
  )
}

