import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-bone/10 bg-ink">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <a href="#inicio">
          <Image
            src="/logo/brd-blanco.svg"
            alt="ByRamaDev"
            width={825}
            height={303}
            priority
            className="h-7 w-auto md:h-8"
          />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-bone/70 transition-colors hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block rounded-full bg-bone px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sand"
          >
            WhatsApp
          </a>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}