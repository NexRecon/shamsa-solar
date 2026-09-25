import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { CalculatorClient } from "@/components/calculator/CalculatorClient";

export const metadata: Metadata = {
  title: "حاسبة الاحتياج",
  description:
    "احسب استهلاكك اليومي من الطاقة، واحصل على تقدير أولي لعدد الألواح وسعة البطارية وحجم العاكس المناسب لأجهزتك.",
};

export default function CalculatorPage() {
  return (
    <Section className="py-12 sm:py-16">
      <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">حاسبة الاحتياج</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        اختر أجهزتك وعددها وساعات تشغيلها، وهذه الأداة تحسب استهلاكك اليومي وتعطيك تقديرًا أوليًا
        لحجم المنظومة المناسبة.
      </p>
      <div className="mt-10">
        <CalculatorClient />
      </div>
    </Section>
  );
}
