import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "عن المشروع",
  description: "شمسة أداة سورية مستقلة لتقدير الاحتياج من الطاقة الشمسية ومقارنة العروض — تعرف على حدودها ونطاقها الحالي.",
};

export default function AboutPage() {
  return (
    <Section className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">عن المشروع</h1>

        <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
          <p>
            شمسة أداة مستقلة تساعد الناس في سوريا على فهم وتقدير احتياجهم من الطاقة الشمسية، وفهم
            مكوّنات المنظومة، ومقارنة عروض التركيب والصيانة التي يحصلون عليها بأنفسهم.
          </p>
          <p>
            <strong className="text-foreground">شمسة لا تبيع ولا تركّب ولا تمثّل أي جهة تركيب أو
            مورّد معيّن.</strong> هي أداة حساب ومقارنة فقط، مبنية لتكون نقطة بداية للفهم والتفاوض —
            وليست بديلًا عن مراجعة فني أو مهندس مختص قبل الشراء أو التركيب الفعلي.
          </p>

          <h2 className="pt-2 font-heading text-xl font-semibold text-foreground">نطاق هذه النسخة</h2>
          <ul className="list-inside list-disc space-y-2">
            <li>تغطي دمشق فقط حاليًا؛ المدن الأخرى ستُضاف تباعًا.</li>
            <li>
              حاسبة الاحتياج تقدّم تقديرًا أوليًا مبنيًا على افتراضات قابلة للتعديل، وليست تصميمًا
              هندسيًا نهائيًا.
            </li>
            <li>
              مقارنة العروض تعتمد كليًا على العروض التي يضيفها المستخدمون بأنفسهم — لا عروض حقيقية
              من شركات مضافة مسبقًا.
            </li>
            <li>طلب العرض أو الصيانة يُرسل عبر واتساب مباشرة من متصفحك، بدون أي خادم وسيط.</li>
          </ul>

          <p className="pt-2">
            لمزيد من التفاصيل حول كيفية التعامل مع بياناتك، راجع{" "}
            <a href="/privacy" className="text-accent-text underline hover:no-underline">
              صفحة الخصوصية
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
