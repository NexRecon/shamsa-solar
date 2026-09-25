import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "الخصوصية",
  description: "كيف تتعامل شمسة مع بياناتك في كل صفحة: الحاسبة، مقارنة العروض، وطلب العرض أو الصيانة.",
};

export default function PrivacyPage() {
  return (
    <Section className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">الخصوصية</h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          هاي الصفحة بتشرح بالضبط شو بيصير ببياناتك بكل جزء من الموقع — بدون صياغات عامة.
        </p>

        <div className="mt-8 space-y-7 leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground">حاسبة الاحتياج</h2>
            <p className="mt-2">
              تعمل بالكامل داخل متصفحك. الأرقام التي تدخلها (الأجهزة، القدرة، الساعات) لا تُرسل إلى
              أي خادم، ولا تُحفظ بعد إغلاق الصفحة.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground">مقارنة العروض</h2>
            <p className="mt-2">
              العروض التي تضيفها تُحفظ في ذاكرة متصفحك المحلية (localStorage) على جهازك فقط. لا تصل
              إلينا ولا إلى أي خادم. إذا مسحت بيانات المتصفح، أو فتحت الموقع من متصفح أو جهاز آخر،
              لن تجد هذه العروض.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground">طلب عرض أو صيانة</h2>
            <p className="mt-2">
              عند تعبئة هذا النموذج، نجهّز رسالة نصية من البيانات التي أدخلتها ونفتحها لك جاهزة في
              واتساب. نحن لا نستقبل هذا النموذج ولا نخزّنه على أي خادم — تذهب بياناتك مباشرة من
              متصفحك إلى واتساب، ولا تُرسل فعليًا إلا بعد أن تضغط إرسال بنفسك من هناك.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground">التتبع والتحليلات</h2>
            <p className="mt-2">لا نستخدم حاليًا أي أداة تتبع أو تحليلات إعلانية على هذا الموقع.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
