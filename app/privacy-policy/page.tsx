import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa'

export const metadata = {
  title: 'سياسة الخصوصية - ماونتن فيو',
  description: 'سياسة الخصوصية لموقع ماونتن فيو',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            سياسة الخصوصية
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">مقدمة</h2>
              <p>
                نحن في ماونتن فيو ملتزمون بحماية خصوصية زوار موقعنا. توضح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية المعلومات الشخصية التي نجمعها منكم.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">المعلومات التي نجمعها</h2>
              <p>
                نجمع المعلومات التالية عند استخدام موقعنا:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>الاسم الكامل</li>
                <li>رقم الهاتف</li>
                <li>عنوان البريد الإلكتروني</li>
                <li>نوع الوحدة المطلوبة</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">كيف نستخدم المعلومات</h2>
              <p>
                نستخدم المعلومات التي نجمعها للأغراض التالية:
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>الرد على استفساراتكم وطلباتكم</li>
                <li>تقديم معلومات عن مشاريعنا وخدماتنا</li>
                <li>تحسين تجربة استخدام الموقع</li>
                <li>إرسال تحديثات وعروض خاصة (بموافقتكم)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">حماية المعلومات</h2>
              <p>
                نتخذ تدابير أمنية مناسبة لحماية معلوماتكم الشخصية من الوصول غير المصرح به أو الكشف أو التغيير أو التدمير.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">مشاركة المعلومات</h2>
              <p>
                لا نبيع أو نؤجر معلوماتكم الشخصية لأطراف ثالثة. قد نشارك معلوماتكم فقط مع شركائنا الموثوق بهم الذين يساعدوننا في تشغيل موقعنا أو تقديم الخدمات لكم، بشرط أن يوافقوا على الحفاظ على سرية هذه المعلومات.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">حقوقكم</h2>
              <p>
                لديكم الحق في الوصول إلى معلوماتكم الشخصية وتصحيحها أو حذفها في أي وقت. للقيام بذلك، يرجى التواصل معنا عبر المعلومات المذكورة في صفحة "اتصل بنا".
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">التغييرات على سياسة الخصوصية</h2>
              <p>
                قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإبلاغكم بأي تغييرات عن طريق نشر السياسة الجديدة على هذه الصفحة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">اتصل بنا</h2>
              <p>
                إذا كان لديكم أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا على:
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








