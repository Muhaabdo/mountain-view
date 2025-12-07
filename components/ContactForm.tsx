'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaPhone, FaEnvelope, FaUser, FaHome } from 'react-icons/fa'

interface CountryCode {
  code: string
  name: string
  dialCode: string
  flag: string
}

export default function ContactForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    countryCode: '+20',
    email: '',
    unitType: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const countryCodes: CountryCode[] = [
    { code: 'EG', name: 'مصر', dialCode: '+20', flag: '🇪🇬' },
    { code: 'SA', name: 'السعودية', dialCode: '+966', flag: '🇸🇦' },
    { code: 'AE', name: 'الإمارات', dialCode: '+971', flag: '🇦🇪' },
    { code: 'KW', name: 'الكويت', dialCode: '+965', flag: '🇰🇼' },
    { code: 'QA', name: 'قطر', dialCode: '+974', flag: '🇶🇦' },
    { code: 'BH', name: 'البحرين', dialCode: '+973', flag: '🇧🇭' },
    { code: 'OM', name: 'عمان', dialCode: '+968', flag: '🇴🇲' },
    { code: 'JO', name: 'الأردن', dialCode: '+962', flag: '🇯🇴' },
    { code: 'LB', name: 'لبنان', dialCode: '+961', flag: '🇱🇧' },
    { code: 'IQ', name: 'العراق', dialCode: '+964', flag: '🇮🇶' },
  ]

  const unitTypes = [
    'ستديو',
    'شقق',
    'دوبلكس',
    'تاون هاوس',
    'فيلات مستقلة',
    'بنتهاوس',
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      })
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب'
    } else if (!/^[0-9]+$/.test(formData.phone)) {
      newErrors.phone = 'رقم الهاتف يجب أن يحتوي على أرقام فقط'
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح'
    }

    if (!formData.unitType) {
      newErrors.unitType = 'يرجى اختيار نوع الوحدة'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      // Store form data in sessionStorage to pass to thank you page
      sessionStorage.setItem('formData', JSON.stringify(formData))
      
      // Redirect to thank you page
      router.push('/thank-you')
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('حدث خطأ. يرجى المحاولة مرة أخرى.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            احصل على عرض أسعار خاص
          </h2>
          <p className="text-lg text-gray-600">
            املأ النموذج وسنتواصل معك في أقرب وقت ممكن
          </p>
        </div>

        {/* Form */}
        <div className="bg-gray-50 rounded-2xl shadow-xl p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaUser className="w-4 h-4 text-primary-600" />
                الاسم <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="أدخل اسمك الكامل"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Phone Field with Country Code */}
            <div>
              <label htmlFor="phone" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaPhone className="w-4 h-4 text-primary-600" />
                رقم الهاتف <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-3">
                {/* Country Code Select */}
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                >
                  {countryCodes.map((country) => (
                    <option key={country.code} value={country.dialCode}>
                      {country.flag} {country.dialCode}
                    </option>
                  ))}
                </select>
                
                {/* Phone Input */}
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="1234567890"
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaEnvelope className="w-4 h-4 text-primary-600" />
                البريد الإلكتروني <span className="text-gray-400 text-xs">(اختياري)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="example@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Unit Type Select */}
            <div>
              <label htmlFor="unitType" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaHome className="w-4 h-4 text-primary-600" />
                نوع الوحدة <span className="text-red-500">*</span>
              </label>
              <select
                id="unitType"
                name="unitType"
                value={formData.unitType}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white transition-all ${
                  errors.unitType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">اختر نوع الوحدة</option>
                {unitTypes.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              {errors.unitType && (
                <p className="mt-1 text-sm text-red-500">{errors.unitType}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

