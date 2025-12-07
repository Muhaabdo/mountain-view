'use client'

import { FaBed, FaBath, FaRulerCombined, FaArrowRight, FaArrowLeft } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useLanguage } from '@/context/LanguageContext'

export default function AvailableUnits() {
  const { dict, language } = useLanguage()

  const units = [
    {
      type: dict.units.types.studio,
      area: '75',
      price: '2,500,000',
      rooms: 1,
      bathrooms: 1,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop',
    },
    {
      type: dict.units.types.apartment,
      area: '125',
      price: '4,200,000',
      rooms: 2,
      bathrooms: 2,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop',
    },
    {
      type: dict.units.types.apartment,
      area: '165',
      price: '5,800,000',
      rooms: 3,
      bathrooms: 3,
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=2070&auto=format&fit=crop',
    },
    {
      type: dict.units.types.duplex,
      area: '240',
      price: '8,500,000',
      rooms: 4,
      bathrooms: 4,
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2074&auto=format&fit=crop',
    },
    {
      type: dict.units.types.villa,
      area: '350',
      price: '15,000,000',
      rooms: 5,
      bathrooms: 6,
      image: 'https://images.unsplash.com/photo-1600596542815-2a4d9f91640e?q=80&w=2075&auto=format&fit=crop',
    },
    {
      type: dict.units.types.villa,
      area: '500',
      price: '22,000,000',
      rooms: 7,
      bathrooms: 8,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop',
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact-form')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="available-units" className="py-16 md:py-20 lg:py-24 bg-gray-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {dict.units.title}
          </h2>
          <p className="text-xl text-gray-600">
            {dict.units.subtitle}
          </p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            key={language} // Force re-render on language change
          >
            {units.map((unit, index) => (
              <SwiperSlide key={index}>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={unit.image}
                      alt={unit.type}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                      {unit.price} {dict.units.currency}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {unit.type}
                    </h3>

                    <div className="grid grid-cols-3 gap-4 mb-6 border-b border-gray-100 pb-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary-600 mb-2">
                          <FaRulerCombined className="w-5 h-5" />
                        </div>
                        <div className="text-sm text-gray-500 mb-1">{dict.units.features.area}</div>
                        <div className="font-bold text-gray-900">{unit.area} م²</div>
                      </div>
                      <div className="text-center border-x border-gray-100">
                        <div className="flex items-center justify-center text-primary-600 mb-2">
                          <FaBed className="w-5 h-5" />
                        </div>
                        <div className="text-sm text-gray-500 mb-1">{dict.units.features.rooms}</div>
                        <div className="font-bold text-gray-900">{unit.rooms}</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary-600 mb-2">
                          <FaBath className="w-5 h-5" />
                        </div>
                        <div className="text-sm text-gray-500 mb-1">{dict.units.features.bathrooms}</div>
                        <div className="font-bold text-gray-900">{unit.bathrooms}</div>
                      </div>
                    </div>

                    <button
                      onClick={scrollToContact}
                      className="w-full bg-gray-50 hover:bg-primary-50 text-gray-900 hover:text-primary-700 font-bold py-3 px-6 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 group-hover:bg-primary-600 group-hover:text-white"
                    >
                      {dict.units.details}
                      {language === 'ar' ? <FaArrowLeft className="w-4 h-4" /> : <FaArrowRight className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 right-0 z-10 bg-white/80 hover:bg-white text-primary-600 p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 translate-x-1/2">
            <FaArrowRight className="w-6 h-6" />
          </button>
          <button className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 left-0 z-10 bg-white/80 hover:bg-white text-primary-600 p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 -translate-x-1/2">
            <FaArrowLeft className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}

