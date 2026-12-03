"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { useSite } from "./site-provider";

const plates = site.architecture.plates;
const ARROW_KEYS = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];

export function ArchitectureStack() {
  const { enquire, setActivePlan } = useSite();
  const [active, setActive] = useState(0);
  const plate = plates[active] ?? plates[0];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!ARROW_KEYS.includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (index + step + plates.length) % plates.length;
    setActive(next);
    e.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="glass-panel relative min-h-[460px] overflow-hidden p-6">
        <div aria-hidden className="blueprint-grid absolute inset-0" />
        <div className="relative flex h-full flex-col justify-between">
          <p className="eyebrow text-signal">{site.architecture.label}</p>
          <div
            role="radiogroup"
            aria-label="Choose a commercial level"
            className="tower-stack mx-auto my-8 grid w-full max-w-sm gap-3"
          >
            {plates.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={i === active}
                tabIndex={i === active ? 0 : -1}
                onKeyDown={(e) => onKeyDown(e, i)}
                onClick={() => setActive(i)}
                className={buttonVariants({
                  variant: "ghost",
                  className: cn("stack-plate h-auto rounded-none whitespace-normal", i === active && "is-active"),
                })}
              >
                <span className="font-mono text-[10px]">0{plates.length - i}</span>
                <span>{p.label}</span>
                <span className="font-display text-lg">{p.area}</span>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-ink-muted">{site.architecture.note}</p>
        </div>
      </div>

      <div className="glass-panel flex flex-col justify-between p-6 md:p-10" aria-live="polite">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-primary">Selected level</p>
            <h3 className="mt-4 font-display text-4xl md:text-6xl">{plate.label}</h3>
          </div>
          <Layers className="size-8 shrink-0 text-signal" />
        </div>
        <div className="my-12 border-y border-ink-border py-8">
          <p className="metallic-text font-display text-6xl md:text-8xl">{plate.area}</p>
          <p className="mt-2 font-mono text-xs text-signal">{plate.unit}</p>
          <p className="mt-7 max-w-xl text-sm leading-relaxed text-ink-muted md:text-base">{plate.detail}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#floor-plans"
            onClick={() => setActivePlan(plate.planIndex)}
            className={buttonVariants({ variant: "architectural", className: "h-12 px-6 text-xs" })}
          >
            {plate.id === "arrival" ? site.architecture.arrivalCta : site.architecture.cta}
            <ArrowUpRight />
          </a>
          <button
            type="button"
            onClick={() => enquire(plate.interest)}
            className={buttonVariants({ variant: "architecturalOutline", className: "h-12 px-6 text-xs" })}
          >
            Enquire
            <ArrowUpRight />
          </button>
        </div>
      </div>
    </div>
  );
}
