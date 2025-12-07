import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'

export const metadata = {
  title: 'شروط الاستخدام - ماونتن فيو',
  description: 'شروط الاستخدام لموقع ماونتن فيو',
}

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            شروط الاستخدام
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">القبول</h2>
              <p>
                من خلال الوصول إلى موقعنا واستخدامه، فإنكم توافقون على الالتزام بشروط وأحكام الاستخدام هذه. إذا لم توافقوا على أي جزء من هذه الشروط، يرجى عدم استخدام موقعنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">استخدام الموقع</h2>
              <p>
                يجوز لكم استخدام موقعنا للأغراض القانونية فقط. لا يجوز لكم:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>استخدام الموقع بأي طريقة قد تلحق الضرر أو تعطل الموقع</li>
                <li>محاولة الحصول على وصول غير مصرح به لأي جزء من الموقع</li>
                <li>استخدام الموقع لأغراض غير قانونية أو محظورة</li>
                <li>نسخ أو تعديل أو إنشاء أعمال مشتقة من محتوى الموقع</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">الملكية الفكرية</h2>
              <p>
                جميع محتويات موقعنا، بما في ذلك النصوص والرسومات والشعارات والصور، هي ملك لنا أو لموفري المحتوى لدينا ومحمية بموجب قوانين حقوق النشر والملكية الفكرية.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">دقة المعلومات</h2>
              <p>
                نسعى جاهدين لضمان دقة المعلومات المعروضة على موقعنا، ولكننا لا نضمن أن جميع المعلومات دقيقة أو كاملة أو محدثة. نحتفظ بالحق في تصحيح أي أخطاء أو إغفالات في أي وقت دون إشعار مسبق.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">روابط لمواقع خارجية</h2>
              <p>
                قد يحتوي موقعنا على روابط لمواقع خارجية. نحن لسنا مسؤولين عن محتوى أو سياسات الخصوصية لهذه المواقع الخارجية.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">إخلاء المسؤولية</h2>
              <p>
                يتم تقديم موقعنا "كما هو" دون أي ضمانات، صريحة أو ضمنية. لن نكون مسؤولين عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية ناتجة عن استخدام أو عدم القدرة على استخدام موقعنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">تعديلات على الشروط</h2>
              <p>
                نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر أي تغييرات على هذه الصفحة، ومن المتوقع أن تراجعوا هذه الشروط بشكل دوري.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">القانون الحاكم</h2>
              <p>
                تخضع هذه الشروط والأحكام وتفسر وفقاً لقوانين جمهورية مصر العربية. أي نزاع ينشأ عن أو يتعلق بهذه الشروط سيكون خاضعاً للولاية القضائية الحصرية لمحاكم مصر.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">اتصل بنا</h2>
              <p>
                إذا كان لديكم أي أسئلة حول شروط الاستخدام هذه، يرجى التواصل معنا على:
              </p>
              <p className="mt-2">
                البريد الإلكتروني: info@mountainview.com<br />
                الهاتف: +20 123 456 7890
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








