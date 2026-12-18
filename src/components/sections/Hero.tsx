import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WHATSAPP_URL } from "@/lib/constants";
import { ChatBubbles } from "./ChatBubbles";

export function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-svh items-center pb-16 pt-28 md:pt-32"
    >
      <Container className="grid items-center gap-16 md:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionLabel>Software y soluciones digitales</SectionLabel>

          <h1 className="mt-8 text-[2.5rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            El siguiente paso de tu negocio{" "}
            <span className="text-gold">empieza acá</span>
          </h1>

          <p className="mt-8 max-w-xl text-base font-medium leading-relaxed text-bone/70 md:text-lg">
            Páginas web, tiendas online y sistemas a medida para impulsar tu
            negocio y potenciar su crecimiento.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
            <Button href={WHATSAPP_URL} external>
              Escribime por WhatsApp
            </Button>
            <Button href="#proyectos" variant="secondary">
              Ver proyectos
            </Button>
          </div>
        </div>

        <ChatBubbles />
      </Container>
    </section>
  );
}
