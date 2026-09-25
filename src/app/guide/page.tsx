import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { BatteryCharging, ClipboardCheck, ShieldCheck, Sun, Zap } from "lucide-react";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "دليل مبسط",
  description: "شرح عربي مبسّط للألواح الشمسية والبطاريات والعاكس والضمان، وما الذي يجب سؤاله قبل الشراء.",
};

function GuideSection({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-divider py-10 first:pt-0 last:border-b-0">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="font-heading text-2xl font-bold text-foreground">{title}</h2>
      </div>
      <div className="mt-4 max-w-3xl space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

export default function GuidePage() {
  return (
    <Section className="py-12 sm:py-16">
      <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">دليل مبسط</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        شرح سريع لمكوّنات منظومة الطاقة الشمسية، وأهم الأسئلة التي يجب طرحها على المورّد قبل التوقيع.
      </p>

      <div className="mt-10">
        <GuideSection icon={Sun} title="الألواح الشمسية">
          <p>
            اللوح الشمسي يحوّل ضوء الشمس مباشرة إلى كهرباء (تيار مستمر). تُقاس قدرته بالواط
            الذروة (Wp) — وهي قدرته تحت ظروف اختبار معيارية، وليست إنتاجه الفعلي طوال اليوم، لأن
            الإنتاج الحقيقي يتغير مع زاوية الشمس والغيوم والحرارة والغبار.
          </p>
          <p>
            النوعان الأكثر انتشارًا: أحادي البلورة (Mono)، وعادة أعلى كفاءة بنفس المساحة، ومتعدد
            البلورات (Poly). الألواح تفقد جزءًا بسيطًا من كفاءتها كل سنة (تدهور طبيعي)، لذلك يستحق
            سؤال المورّد عن نسبة التدهور السنوي المضمونة.
          </p>
        </GuideSection>

        <GuideSection icon={BatteryCharging} title="البطاريات">
          <p>
            البطارية تخزّن الطاقة الفائضة نهارًا لاستخدامها ليلًا أو عند الغيم. النوعان الشائعان
            اليوم: بطاريات الليثيوم (وخصوصًا LiFePO4) — أغلى ثمنًا، لكن عمرها أطول بكثير (آلاف
            دورات الشحن) ويمكن استخدام جزء أكبر من سعتها؛ وبطاريات الرصاص الحمضي (AGM/Gel) — أرخص،
            لكن عمرها أقصر ويُنصح بعدم تفريغها لأكثر من نصف سعتها تقريبًا للحفاظ عليها.
          </p>
          <p>
            سعة البطارية بالكيلوواط ساعة (kWh) تخبرك كم طاقة تخزّن، وليس كم قدرة تعطي في اللحظة
            الواحدة — هذا دور العاكس.
          </p>
        </GuideSection>

        <GuideSection icon={Zap} title="العاكس (Inverter)">
          <p>
            العاكس يحوّل التيار المستمر من الألواح والبطارية إلى تيار متردد تستخدمه أجهزتك المنزلية
            العادية. أشهر الأنواع: عاكس هجين (Hybrid) يعمل مع الشبكة العامة والبطارية معًا وهو
            الأكثر شيوعًا حاليًا، وعاكس منفصل تمامًا عن الشبكة (Off-grid)، وعاكس مربوط بالشبكة فقط
            بدون بطارية (Grid-tie).
          </p>
          <p>
            المهم عند المقارنة: <strong className="text-foreground">القدرة المستمرة</strong> (كم
            واط يشغّل بثبات)، و<strong className="text-foreground">قدرة الذروة/الإقلاع (Surge)</strong>{" "}
            — وهذه أهم بكثير لو عندك أجهزة فيها محرك مثل الثلاجة أو المكيف أو مضخة المياه، لأنها
            تسحب عند بدء التشغيل تيارًا أعلى من المعتاد بعدة أضعاف لأجزاء من الثانية. اسأل أيضًا عن
            وجود منظم شحن MPPT، فهو أكفأ من النوع القديم PWM.
          </p>
        </GuideSection>

        <GuideSection icon={ShieldCheck} title="الضمان">
          <p>
            الضمان يختلف حسب كل مكوّن. الألواح غالبًا لها ضمانان منفصلان: ضمان على التصنيع (سنوات
            قليلة) وضمان على نسبة الإنتاج (أطول عادة، يضمن ألا يقل الإنتاج عن نسبة معينة بعد سنوات).
            للبطارية والعاكس ضمان تصنيع منفصل، وعادة أقصر من ضمان الألواح.
          </p>
          <p>
            لا تكتفِ بسؤال &quot;كم سنة ضمان؟&quot; — اسأل: هل يشمل الاستبدال الكامل أم الإصلاح
            فقط؟ هل يشمل قطع الغيار والعمالة معًا أم قطع الغيار فقط؟ ومين يقدّم الضمان فعليًا،
            الموزّع المحلي أم الشركة المصنّعة؟
          </p>
        </GuideSection>

        <GuideSection icon={ClipboardCheck} title="قبل ما توقّع: شو لازم تسأل">
          <ul className="list-inside list-disc space-y-2">
            <li>شو كفاءة الألواح ونسبة التدهور السنوي المضمونة؟</li>
            <li>شو نوع البطارية بالضبط، وكم دورة شحن وتفريغ عمرها الافتراضي؟</li>
            <li>شو القدرة المستمرة وقدرة الذروة (Surge) للعاكس، وهل فيه MPPT؟</li>
            <li>هل حسب المورّد تيارات إقلاع أجهزتك الكبيرة (مكيف، ثلاجة، مضخة مياه)؟</li>
            <li>شو بالضبط مشمول بالسعر: التركيب؟ الأسلاك والحماية؟ لوحة القواطع؟</li>
            <li>شو مدة الضمان لكل قطعة على حدة، ومين يقدّم الصيانة بعد انتهاء الضمان؟</li>
            <li>هل قطع التبديل متوفرة محليًا لو تعطلت قطعة بعد سنة أو سنتين؟</li>
            <li>هل في تقرير أو دراسة مبدئية مكتوبة، أم مجرد عرض سعر عام؟</li>
          </ul>
        </GuideSection>
      </div>
    </Section>
  );
}
