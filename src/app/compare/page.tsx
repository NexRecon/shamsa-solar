import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { CompareClient } from "@/components/compare/CompareClient";

export const metadata: Metadata = {
  title: "مقارنة العروض",
  description: "أضف العروض التي حصلت عليها من موردين حقيقيين وقارنها جنبًا إلى جنب — تُحفظ محليًا على جهازك فقط.",
};

export default function ComparePage() {
  return (
    <Section className="py-12 sm:py-16">
      <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">مقارنة العروض</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        أضف العروض التي حصلت عليها بنفسك من موردين حقيقيين، وقارنها من حيث السعر والمواصفات
        والضمان قبل ما تقرر.
      </p>
      <div className="mt-10">
        <CompareClient />
      </div>
    </Section>
  );
}
