import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SERVICES } from "@/data/services";
import { WHATSAPP_URL } from "@/lib/constants";

export function Services() {
  return (
    <section id="servicios" className="bg-cream py-24 text-ink md:py-40">
      <Container>
        <SectionLabel on="light">Servicios</SectionLabel>

        <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Lo que puedo construir para tu negocio
        </h2>

        <ol className="mt-14 md:mt-20">
          {SERVICES.map((service, index) => (
            <li
              key={service.title}
              className="relative pb-16 pl-10 last:pb-0 md:pb-20 md:pl-16 before:absolute before:-bottom-2 before:left-2 before:top-2 before:w-px before:-translate-x-1/2 before:bg-ink/15 last:before:hidden"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 z-10 h-4 w-4 rounded-full bg-ink ring-4 ring-cream"
              />

              <div className="md:grid md:grid-cols-[1fr_1.1fr] md:gap-12">
                <div>
                  <span className="block text-xs font-semibold leading-4 tracking-[0.2em] text-taupe">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight md:text-3xl">
                    {service.title}
                  </h3>
                </div>

                <p className="mt-3 max-w-md text-base font-medium leading-relaxed text-taupe md:mt-0 md:pt-7 md:text-lg">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-6 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-xl font-bold tracking-tight md:text-2xl">
            ¿No sabés cuál necesitás? Escribime y lo vemos.
          </p>
          <Button href={WHATSAPP_URL} external on="light">
            Escribime por WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
