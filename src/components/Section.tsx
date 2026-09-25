import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { cn } from "@/lib/cn";

export function Section({
  children,
  className,
  alt = false,
  as: As = "section",
}: {
  children: ReactNode;
  className?: string;
  alt?: boolean;
  as?: "section" | "div";
}) {
  return (
    <As className={cn("py-16 sm:py-20", alt && "bg-background-alt", className)}>
      <Container>{children}</Container>
    </As>
  );
}
