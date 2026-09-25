export function SunBurst({ className }: { className?: string }) {
  const rays = Array.from({ length: 24 }).map((_, i) => {
    const angle = (i * Math.PI * 2) / 24;
    const isLong = i % 3 === 0;
    const inner = 92;
    const outer = isLong ? 150 : 122;
    const x1 = 200 + inner * Math.cos(angle);
    const y1 = 200 + inner * Math.sin(angle);
    const x2 = 200 + outer * Math.cos(angle);
    const y2 = 200 + outer * Math.sin(angle);
    return { x1, y1, x2, y2, key: i, opacity: isLong ? 0.5 : 0.25 };
  });

  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <circle cx="200" cy="200" r="70" fill="var(--accent)" opacity="0.9" />
      <circle cx="200" cy="200" r="70" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.3" />
      <circle cx="200" cy="200" r="180" fill="none" stroke="var(--secondary)" strokeWidth="1" opacity="0.15" />
      {rays.map((r) => (
        <line
          key={r.key}
          x1={r.x1}
          y1={r.y1}
          x2={r.x2}
          y2={r.y2}
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity={r.opacity}
        />
      ))}
    </svg>
  );
}
