import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { QuoteClient } from "@/components/quote/QuoteClient";

export const metadata: Metadata = {
  title: "اطلب عرضًا أو صيانة",
  description: "صف احتياجك ومدينتك، وأرسل طلبك مباشرة عبر واتساب — بدون أي خادم أو تخزين لبياناتك.",
};

export default function QuotePage() {
  return (
    <Section className="py-12 sm:py-16">
      <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">اطلب عرضًا أو صيانة</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        عبّئ التفاصيل بالأسفل، ورح نجهّز لك رسالة واتساب جاهزة بكل المعلومات — ترسلها بنفسك بضغطة
        واحدة. ما منجمع ولا منخزّن هالبيانات عنا.
      </p>
      <div className="mt-10 max-w-3xl">
        <QuoteClient />
      </div>
    </Section>
  );
}
