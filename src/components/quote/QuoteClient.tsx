"use client";

import { useId, useRef, useState } from "react";
import { AlertCircle, MessageCircleMore, TriangleAlert } from "lucide-react";
import { Button } from "@/components/Button";
import { CITIES, DEFAULT_CITY_ID } from "@/lib/cities";
import { WHATSAPP_NUMBER } from "@/lib/config";

const SERVICE_TYPES = ["تركيب جديد", "صيانة", "استشارة قبل الشراء", "أخرى"] as const;
const CONTACT_METHODS = ["واتساب", "اتصال هاتفي", "بريد إلكتروني"] as const;

interface FormErrors {
  description?: string;
  contactValue?: string;
}

export function QuoteClient() {
  const isConfigured = WHATSAPP_NUMBER.trim().length > 0;
  const formId = useId();
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const [serviceType, setServiceType] = useState<(typeof SERVICE_TYPES)[number]>(SERVICE_TYPES[0]);
  const [description, setDescription] = useState("");
  const [contactMethod, setContactMethod] = useState<(typeof CONTACT_METHODS)[number]>(CONTACT_METHODS[0]);
  const [contactValue, setContactValue] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [waLink, setWaLink] = useState("");
  const [messagePreview, setMessagePreview] = useState("");

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!description.trim()) next.description = "صف طلبك باختصار حتى نفهم احتياجك.";
    if (!contactValue.trim()) next.contactValue = "أدخل رقمك أو بريدك حتى نقدر نرد عليك.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setStatus("loading");
    const city = CITIES.find((c) => c.id === cityId)?.name ?? cityId;
    const lines = [
      "طلب عرض/صيانة من موقع شَمسة",
      `الاسم: ${name.trim() || "غير محدد"}`,
      `المدينة: ${city}`,
      `نوع الخدمة: ${serviceType}`,
      `الوصف: ${description.trim()}`,
      `وسيلة التواصل المفضلة: ${contactMethod} — ${contactValue.trim()}`,
    ];
    const message = lines.join("\n");
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    await new Promise((resolve) => setTimeout(resolve, 400));
    setMessagePreview(message);
    setWaLink(link);
    setStatus("ready");
  }

  const inputClasses = "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-foreground";

  return (
    <div className="space-y-8">
      {!isConfigured && (
        <div className="flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 p-4">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-foreground">
            استقبال الطلبات عبر واتساب غير مفعّل بعد على هذا الموقع. تقدر تعبئ الطلب بالأسفل لتجربته،
            لكن الإرسال الفعلي سيُفعَّل بعد ربط رقم واتساب حقيقي.
          </p>
        </div>
      )}

      {status === "ready" ? (
        <div className="rounded-2xl border border-accent/40 bg-background-alt p-6">
          <div className="flex items-start gap-3">
            <MessageCircleMore className="mt-0.5 h-6 w-6 shrink-0 text-accent-text" aria-hidden="true" />
            <div>
              <p className="font-heading text-lg font-semibold text-foreground">جاهز! افتح واتساب لإكمال الإرسال</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                جهّزنا رسالتك أدناه. اضغط الزر لفتحها في واتساب، وأرسلها من هناك — طلبك لا يصل إلينا
                إلا بعد ما تضغط إرسال داخل واتساب.
              </p>
            </div>
          </div>
          <pre className="ltr-nums mt-4 whitespace-pre-wrap rounded-xl border border-divider bg-background p-4 text-start text-sm leading-relaxed text-foreground">
            {messagePreview}
          </pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={waLink} target="_blank" rel="noopener noreferrer" size="lg">
              افتح واتساب لإرسال الطلب
            </Button>
            <Button variant="secondary" onClick={() => setStatus("idle")}>
              تعديل الطلب
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {Object.keys(errors).length > 0 && (
            <div ref={errorSummaryRef} role="alert" tabIndex={-1} className="rounded-2xl border border-destructive/40 bg-destructive/5 p-5">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">في حقول ناقصة</p>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {errors.description && (
                      <li>
                        <a href={`#${formId}-description`} className="text-accent-text underline hover:no-underline">
                          {errors.description}
                        </a>
                      </li>
                    )}
                    {errors.contactValue && (
                      <li>
                        <a href={`#${formId}-contact-value`} className="text-accent-text underline hover:no-underline">
                          {errors.contactValue}
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${formId}-name`} className="text-sm font-medium text-foreground">
                الاسم (اختياري)
              </label>
              <input id={`${formId}-name`} value={name} onChange={(e) => setName(e.target.value)} className={inputClasses} />
            </div>

            <div>
              <label htmlFor={`${formId}-city`} className="text-sm font-medium text-foreground">
                المدينة
              </label>
              <select id={`${formId}-city`} value={cityId} onChange={(e) => setCityId(e.target.value)} className={inputClasses}>
                {CITIES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${formId}-service`} className="text-sm font-medium text-foreground">
                نوع الخدمة
              </label>
              <select
                id={`${formId}-service`}
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as typeof serviceType)}
                className={inputClasses}
              >
                {SERVICE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${formId}-contact-method`} className="text-sm font-medium text-foreground">
                وسيلة التواصل المفضلة
              </label>
              <select
                id={`${formId}-contact-method`}
                value={contactMethod}
                onChange={(e) => setContactMethod(e.target.value as typeof contactMethod)}
                className={inputClasses}
              >
                {CONTACT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${formId}-contact-value`} className="text-sm font-medium text-foreground">
                رقمك أو بريدك
              </label>
              <input
                id={`${formId}-contact-value`}
                value={contactValue}
                onChange={(e) => setContactValue(e.target.value)}
                aria-invalid={Boolean(errors.contactValue)}
                placeholder="مثال: 0912345678"
                className={inputClasses}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${formId}-description`} className="text-sm font-medium text-foreground">
                وصف الطلب
              </label>
              <textarea
                id={`${formId}-description`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                aria-invalid={Boolean(errors.description)}
                rows={4}
                placeholder="مثال: بدي منظومة لتشغيل ثلاجة وإنارة ومروحتين، والبيت طابقين."
                className={inputClasses}
              />
            </div>
          </div>

          <Button type="submit" size="lg" disabled={status === "loading"}>
            {status === "loading" ? "جارٍ التجهيز…" : "جهّز الطلب للإرسال"}
          </Button>
        </form>
      )}
    </div>
  );
}
