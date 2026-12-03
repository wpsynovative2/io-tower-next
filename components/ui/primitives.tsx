import type { ReactNode } from "react";
import { DISCLAIMER } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-display font-medium uppercase whitespace-nowrap", className)}
      aria-label="I/O Tower"
    >
      {"I/O Tower"}
    </span>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return <p className={cn("text-[10px] leading-relaxed text-ink-muted", className)}>{DISCLAIMER}</p>;
}

export function SectionEyebrow({ number, children }: { number: string; children: ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 text-primary">
      <span className="font-mono text-ink-muted">/{number}</span>
      <span className="h-px w-6 bg-primary" />
      {children}
    </p>
  );
}
