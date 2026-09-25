import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/Container";
import { NAV_LINKS } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-divider bg-background-alt">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            شمسة أداة تقدير ومقارنة مستقلة لسوق الطاقة الشمسية في سوريا — وليست بائعة أو مركّبة أو
            وكيلة لأي جهة.
          </p>
        </div>

        <nav aria-label="روابط الفوتر" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-foreground/80 hover:text-accent-text">
              {link.label}
            </Link>
          ))}
          <Link href="/privacy" className="text-foreground/80 hover:text-accent-text">
            الخصوصية
          </Link>
        </nav>
      </Container>
      <Container className="border-t border-divider py-4">
        <p className="text-xs text-muted-foreground">
          <span className="ltr-nums">© {year}</span> شَمسة. نسخة أولى — دمشق فقط حاليًا.
        </p>
      </Container>
    </footer>
  );
}
