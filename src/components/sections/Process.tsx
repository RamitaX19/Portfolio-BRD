import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PROCESS_STEPS } from "@/data/process";
import { ProcessStepper } from "./ProcessStepper";

export function Process() {
  return (
    <section id="proceso" className="bg-cream py-24 text-ink md:py-40">
      <Container>
        <SectionLabel on="light">Proceso</SectionLabel>

        <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Cómo trabajo, paso a paso
        </h2>

        <div className="mt-14 md:mt-20">
          <ProcessStepper steps={PROCESS_STEPS} />
        </div>
      </Container>
    </section>
  );
}