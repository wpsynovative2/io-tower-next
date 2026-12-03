"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Navigation } from "lucide-react";
import { routeUrl, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

const ANGLES = [-35, 25, 82, 145, 210];
const times = site.location.times;

export function RouteRadar() {
  const [active, setActive] = useState(0);
  const route = times[active] ?? times[0];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowDown" ? 1 : -1) + times.length) % times.length;
    setActive(next);
    e.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="glass-panel relative aspect-square min-h-[340px] overflow-hidden p-5">
        <p className="relative z-10 eyebrow text-signal">{site.location.radarLabel}</p>
        <div aria-hidden className="radar-face absolute inset-[11%]">
          <span className="radar-sweep" />
          <span className="radar-origin">I/O</span>
          {times.map((t, i) => {
            const angle = ANGLES[i] ?? 0;
            return (
              <span
                key={t.place}
                className={cn("radar-vector", i === active && "is-active")}
                style={{ width: `${22 + t.mins * 1.15}%`, transform: `rotate(${angle}deg)` }}
              >
                <i style={{ transform: `rotate(${-angle}deg)` }}>{t.short}</i>
              </span>
            );
          })}
        </div>
        <p className="absolute bottom-5 left-5 right-5 text-[9px] text-ink-muted">{site.location.radarNote}</p>
      </div>

      <div className="glass-panel p-5 md:p-7">
        <div className="grid gap-2" role="listbox" aria-label="Indicative travel times">
          {times.map((t, i) => (
            <button
              key={t.place}
              type="button"
              role="option"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onKeyDown={(e) => onKeyDown(e, i)}
              onClick={() => setActive(i)}
              className={buttonVariants({
                variant: "ghost",
                className: cn("route-row h-auto rounded-none whitespace-normal", i === active && "is-active"),
              })}
            >
              <span className="font-mono text-[10px] text-ink-muted">V{i + 1}</span>
              <span className="text-left text-sm">{t.place}</span>
              <span className="font-display text-3xl">
                {String(t.mins).padStart(2, "0")}
                <small>MIN</small>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 border-t border-ink-border pt-6">
          <p className="eyebrow text-signal">{site.location.routeLabel}</p>
          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="font-display text-2xl">{route.place}</p>
            <Navigation className="size-5 shrink-0 text-primary" />
          </div>
          <p className="mt-2 text-xs text-ink-muted">
            {route.mins} min / {site.location.note}
          </p>
          <a
            href={routeUrl(route.place)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "architecturalOutline", className: "mt-6 h-11 px-5 text-xs" })}
          >
            {site.location.routeCta}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}
