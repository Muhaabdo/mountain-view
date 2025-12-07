'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa'

export default function ThankYouPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<any>(null)

  useEffect(() => {
    // Get form data from sessionStorage
    const storedData = sessionStorage.getItem('formData')
    if (storedData) {
      setFormData(JSON.parse(storedData))
      // Clear sessionStorage after reading
      sessionStorage.removeItem('formData')
    } else {
      // If no data, redirect to home
      router.push('/')
    }
  }, [router])

  const handleGoBack = () => {
    router.push('/')
  }

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="bg-green-100 rounded-full p-4">
              <FaCheckCircle className="w-16 h-16 text-green-500" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            شكراً لك!
          </h1>

          {/* Message */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
            تم استلام استفسارك وسوف نتواصل معك في أقرب فرصة ممكنة
          </p>

          {/* Form Data Summary */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-right">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">تفاصيل الاستفسار:</h3>
            <div className="space-y-2 text-gray-700">
              <p><span className="font-semibold">الاسم:</span> {formData.name}</p>
              <p>
                <span className="font-semibold">رقم الهاتف:</span> {formData.countryCode} {formData.phone}
              </p>
              {formData.email && (
                <p><span className="font-semibold">البريد الإلكتروني:</span> {formData.email}</p>
              )}
              <p><span className="font-semibold">نوع الوحدة:</span> {formData.unitType}</p>
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={handleGoBack}
            className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <span>العودة للصفحة الرئيسية</span>
            <FaArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

