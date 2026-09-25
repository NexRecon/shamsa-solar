import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { SunMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <Section className="py-24 text-center">
      <SunMark className="mx-auto h-12 w-12 text-accent" />
      <h1 className="mt-6 font-heading text-3xl font-bold text-foreground">ما لقينا هاي الصفحة</h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
        يمكن الرابط تغيّر أو غير موجود أصلًا. جرّب ترجع للرئيسية أو تبدأ حساب احتياجك.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">الصفحة الرئيسية</Button>
        <Button href="/calculator" variant="secondary">
          احسب احتياجك
        </Button>
      </div>
    </Section>
  );
}
