"use client";

import { useState } from "react";
import type { ProcessStep } from "@/data/process";

interface ProcessStepperProps {
  steps: ProcessStep[];
}

export function ProcessStepper({ steps }: ProcessStepperProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex gap-6 md:gap-16">
      <ol className="w-6 shrink-0">
        {steps.map((step, index) => {
          const isActive = index === active;
          const isDone = index < active;
          const isLast = index === steps.length - 1;

          const line = isLast
            ? ""
            : `after:absolute after:-bottom-3 after:left-1/2 after:top-3 after:w-px after:-translate-x-1/2 ${
                isDone ? "after:bg-gold" : "after:bg-sand"
              }`;

          const marker = isActive
            ? "h-6 w-6 border-[6px] border-ink bg-cream"
            : isDone
              ? "h-3.5 w-3.5 bg-gold"
              : "h-4 w-4 border-2 border-taupe/70 bg-cream";

          return (
            <li key={step.title} className={`relative flex h-14 items-start justify-center ${line}`}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-current={isActive ? "step" : undefined}
                aria-label={`Paso ${index + 1}: ${step.title}`}
                className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full before:absolute before:-inset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span className={`block rounded-full ${marker}`} />
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid min-w-0 flex-1">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className={`col-start-1 row-start-1 ${index === active ? "" : "invisible"}`}
          >
            <p className="text-xs font-semibold uppercase leading-4 tracking-[0.2em] text-taupe">
              Paso {index + 1} de {steps.length}
            </p>
            <span
              aria-hidden="true"
              className="mt-2 block text-[5.5rem] font-extrabold leading-none tracking-tighter text-sand md:text-[8rem]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight md:text-4xl">
              {step.title}
            </h3>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-taupe md:text-lg">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}