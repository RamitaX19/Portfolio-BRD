import type { ReactNode } from "react";

type Variant = "primary" | "secondary";
type Surface = "dark" | "light";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  on?: Surface;
  external?: boolean;
}

const styles: Record<Surface, Record<Variant, string>> = {
  dark: {
    primary: "bg-bone text-ink hover:bg-sand",
    secondary: "border border-bone/30 text-bone hover:border-bone",
  },
  light: {
    primary: "bg-ink text-bone hover:bg-taupe",
    secondary: "border border-ink/30 text-ink hover:border-ink",
  },
};

export function Button({
  href,
  children,
  variant = "primary",
  on = "dark",
  external = false,
}: ButtonProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold transition-colors ${styles[on][variant]}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}
