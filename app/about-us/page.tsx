import Link from 'next/link'
import { FaArrowRight, FaBuilding, FaAward, FaUsers } from 'react-icons/fa'

export const metadata = {
  title: 'من نحن - ماونتن فيو',
  description: 'تعرف على شركة ماونتن فيو',
}

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Header Section */}
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl shadow-xl p-8 md:p-12 text-white text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">من نحن</h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
            شركة ماونتن فيو - رؤيتنا هي بناء مستقبل أفضل
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <FaBuilding className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">خبرة عريقة</h3>
            <p className="text-gray-600">
              أكثر من 10 سنوات من الخبرة في مجال التطوير العقاري والبناء
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <FaAward className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">جودة مضمونة</h3>
            <p className="text-gray-600">
              التزامنا بالجودة والتميز في جميع مشاريعنا
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <FaUsers className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">فريق محترف</h3>
            <p className="text-gray-600">
              فريق من الخبراء والمهنيين المتفانين في عملهم
            </p>
          </div>
        </div>

        {/* About Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">من نحن</h2>
              <p>
                نحن شركة ماونتن فيو، رائدون في مجال التطوير العقاري في مصر. نسعى لتقديم حلول سكنية واستثمارية عالية الجودة تلبي احتياجات عملائنا وتتجاوز توقعاتهم.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">رؤيتنا</h2>
              <p>
                نطمح لأن نكون الشركة الرائدة في مجال التطوير العقاري في المنطقة، من خلال تقديم مشاريع مبتكرة وعصرية تجمع بين الجودة والتصميم المتميز والقيمة الاستثمارية.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">مهمتنا</h2>
              <p>
                مهمتنا هي بناء مجتمعات سكنية راقية توفر لسكانها أسلوب حياة متميز. نحن نلتزم بتقديم وحدات سكنية بجودة عالية في مواقع استراتيجية مميزة، مع ضمان أفضل قيمة مقابل المال لعملائنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">مشاريعنا</h2>
              <p>
                نعمل على تطوير مشاريع في مواقع مميزة تشمل:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>الساحل الشمالي</li>
                <li>أكتوبر وزايد</li>
                <li>القاهرة الجديدة</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">قيمنا</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>الجودة:</strong> التزامنا بالتميز في كل ما نقوم به</li>
                <li><strong>الشفافية:</strong> علاقة مبنية على الصدق والوضوح</li>
                <li><strong>الابتكار:</strong> استخدام أحدث التقنيات والتصاميم</li>
                <li><strong>الالتزام:</strong> الوفاء بوعودنا لعملائنا</li>
                <li><strong>رضا العملاء:</strong> عملاؤنا هم محور كل ما نقوم به</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">اتصل بنا</h2>
              <p>
                نحن هنا للإجابة على جميع استفساراتكم. للتواصل معنا:
              </p>
              <p className="mt-2">
                البريد الإلكتروني: info@mountainview.com<br />
                الهاتف: +20 123 456 7890<br />
                العنوان: القاهرة، مصر
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              <FaArrowRight className="w-4 h-4" />
              <span>العودة للصفحة الرئيسية</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}








