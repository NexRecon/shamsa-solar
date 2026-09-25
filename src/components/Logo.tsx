export function SunMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="10" fill="currentColor" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI) / 4;
        const inner = 16;
        const outer = 22;
        const x1 = 24 + inner * Math.cos(angle);
        const y1 = 24 + inner * Math.sin(angle);
        const x2 = 24 + outer * Math.cos(angle);
        const y2 = 24 + outer * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <SunMark className="h-8 w-8 text-accent" />
      <span className="font-heading text-2xl font-semibold text-foreground">شَمسة</span>
    </span>
  );
}
