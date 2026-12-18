"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 text-bone"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <path d="M3 3l12 12M15 3L3 15" />
          ) : (
            <path d="M2 5h14M2 13h14" />
          )}
        </svg>
      </button>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Móvil"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-center gap-8 bg-ink px-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-4xl font-extrabold tracking-tight text-bone"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <Button href={WHATSAPP_URL} external>
              Escribime por WhatsApp
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}
