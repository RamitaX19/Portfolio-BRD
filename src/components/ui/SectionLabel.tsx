import type { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  on?: "dark" | "light";
}

export function SectionLabel({ children, on = "dark" }: SectionLabelProps) {
  const text = on === "dark" ? "text-gold" : "text-taupe";
  const line = on === "dark" ? "bg-gold" : "bg-taupe";

  return (
    <p
      className={`flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] md:text-[13px] ${text}`}
    >
      <span className={`h-px w-10 ${line}`} aria-hidden="true" />
      {children}
    </p>
  );
}
