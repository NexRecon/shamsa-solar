import { Calculator, GitCompareArrows, ListChecks, Wrench } from "lucide-react";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { SunBurst } from "@/components/SunBurst";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_ITEMS } from "@/data/faq";

const STEPS = [
  {
    icon: ListChecks,
    title: "اختر أجهزتك",
    description: "حدّد الأجهزة التي تريد تشغيلها، وعدد كل جهاز، وساعات تشغيله اليومية.",
  },
  {
    icon: Calculator,
    title: "شوف التقدير الأولي",
    description:
      "نحسب استهلاكك اليومي من الطاقة، ونعطيك تقديرًا أوليًا لعدد الألواح وسعة البطارية وحجم العاكس.",
  },
  {
    icon: GitCompareArrows,
    title: "قارن العروض",
    description: "أضف العروض التي حصلت عليها من موردين حقيقيين وقارنها جنبًا إلى جنب.",
  },
  {
    icon: Wrench,
    title: "اطلب عرضًا أو صيانة",
    description: "إذا قررت، أرسل طلبك مباشرة عبر واتساب مع تفاصيل واضحة عن احتياجك.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <SunBurst className="pointer-events-none absolute -left-24 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 sm:block lg:-left-10" />
        <div className="relative mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-2xl lg:mr-auto lg:ms-[38%] lg:max-w-xl">
            <h1 className="text-balance font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              شو بدك تشغّل على الطاقة الشمسية؟
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              شمسة تساعدك تفهم قد إيش تحتاج من ألواح وبطاريات وعاكس لتشغيل أجهزتك، وتقارن بين
              عروض التركيب التي تصلك، قبل ما تقرر. نبدأ بدمشق، ونوسّع المدن تباعًا.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/calculator" size="lg">
                احسب احتياجك الآن
              </Button>
              <Button href="/compare" size="lg" variant="secondary">
                قارن عروضًا وصلتك
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section alt>
        <h2 className="font-heading text-3xl font-bold text-foreground">كيف تعمل الخدمة؟</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div key={step.title}>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="ltr-nums font-heading text-sm font-semibold text-accent-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="font-heading text-3xl font-bold text-foreground">أسئلة شائعة</h2>
        <div className="mt-8">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </Section>
    </>
  );
}
