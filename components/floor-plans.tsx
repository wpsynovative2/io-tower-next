"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Crosshair, Maximize2 } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { PlanViewer } from "./plan-viewer";
import { useSite } from "./site-provider";

const plans = site.plans;

export function FloorPlans() {
  const { activePlan, setActivePlan, interest, enquire } = useSite();
  const [viewerOpen, setViewerOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const plan = plans[activePlan] ?? plans[0];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const count = plans.length;
    let next = activePlan;
    if (e.key === "ArrowRight") next = (activePlan + 1) % count;
    else if (e.key === "ArrowLeft") next = (activePlan - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;
    e.preventDefault();
    setActivePlan(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Commercial floor plans"
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0"
      >
        {plans.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={i === activePlan}
            aria-controls={`panel-${p.id}`}
            tabIndex={i === activePlan ? 0 : -1}
            onClick={() => setActivePlan(i)}
            className={buttonVariants({
              variant: "ghost",
              className: cn(
                "h-auto shrink-0 rounded-none border px-4 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                i === activePlan
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
              ),
            })}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${plan.id}`}
        aria-labelledby={`tab-${plan.id}`}
        className="mt-6 grid gap-5 lg:grid-cols-[1fr_260px]"
      >
        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          aria-label={`Open ${plan.label} full screen`}
          className={buttonVariants({
            variant: "ghost",
            className:
              "scanner-frame group relative block h-auto w-full p-0 hover:bg-card overflow-hidden rounded-none border border-signal/40 bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          })}
        >
          <Image
            key={plan.image.src}
            src={plan.image.src}
            width={plan.image.width}
            height={plan.image.height}
            alt={`${plan.label} — drawing from the I/O Tower brochure`}
            quality={90}
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="mx-auto max-h-[70vh] w-full object-contain"
          />
          <span aria-hidden className="scanner-overlay">
            <span className="scan-line" />
            <span className="crosshair-x" />
            <span className="crosshair-y" />
            <Crosshair className="crosshair-icon" />
            <span className="scanner-label">{site.scanner.label}</span>
          </span>
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-none bg-foreground/90 px-4 py-2 text-xs text-background">
            <Maximize2 className="h-3.5 w-3.5" /> View full screen &amp; zoom
          </span>
        </button>

        <aside className="glass-panel p-5" aria-label="Floor plan specifications">
          <p className="eyebrow text-signal">{site.scanner.source}</p>
          <dl className="mt-6 divide-y divide-ink-border border-y border-ink-border">
            {site.scanner.specs.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between py-4">
                <dt className="text-sm text-ink-muted">{spec.label}</dt>
                <dd className="font-display text-3xl text-primary">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 font-mono text-[10px] text-ink-muted">ACTIVE / {plan.label}</p>
        </aside>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">Commercial floor drawings / I/O Tower brochure</p>
        <button
          type="button"
          onClick={() => enquire(interest === "Site Visit" ? "Full Floor" : interest)}
          className={buttonVariants({
            variant: "ghost",
            className:
              "inline-flex h-12 items-center justify-center rounded-none bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          })}
        >
          Request Floor Plan Details
        </button>
      </div>

      {viewerOpen && (
        <PlanViewer src={plan.image.src} label={plan.label} onClose={() => setViewerOpen(false)} />
      )}
    </div>
  );
}
