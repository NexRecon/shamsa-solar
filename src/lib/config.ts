export const SITE_NAME = "شَمسة";

export const SITE_TAGLINE = "شو بدك تشغّل على الطاقة الشمسية؟";

export const SITE_DESCRIPTION =
  "أداة سورية مستقلة تساعدك على تقدير احتياجك من الطاقة الشمسية، وفهم مكوناتها، ومقارنة عروض التركيب والصيانة. تبدأ بدمشق.";

// Updated once the production deployment URL is known.
export const SITE_URL = "https://shamsa-solar.vercel.app";

// TODO(owner): ضع رقم واتساب الفعلي لاستقبال طلبات العروض والصيانة، بصيغة دولية بدون + أو صفر بداية (مثال: 963912345678).
// إلى أن يُستبدل هذا الرقم، نموذج "طلب عرض أو صيانة" سيفتح واتساب برقم غير فعّال.
export const WHATSAPP_NUMBER = "";

export const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/calculator", label: "الحاسبة" },
  { href: "/compare", label: "مقارنة العروض" },
  { href: "/quote", label: "اطلب عرضًا" },
  { href: "/guide", label: "الدليل" },
  { href: "/about", label: "عن المشروع" },
] as const;
