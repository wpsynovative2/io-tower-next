"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Interest } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/utils";

interface SiteState {
  interest: Interest;
  setInterest: (interest: Interest) => void;
  /** Select an interest, scroll to the enquiry form and focus its first field. */
  enquire: (interest: Interest) => void;
  activePlan: number;
  setActivePlan: (index: number) => void;
}

const SiteContext = createContext<SiteState | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [interest, setInterest] = useState<Interest>("Site Visit");
  const [activePlan, setActivePlan] = useState(0);

  const enquire = useCallback((next: Interest) => {
    setInterest(next);
    document
      .getElementById("enquire")
      ?.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });
    window.setTimeout(() => document.getElementById("name")?.focus({ preventScroll: true }), 700);
  }, []);

  const value = useMemo(
    () => ({ interest, setInterest, enquire, activePlan, setActivePlan }),
    [interest, enquire, activePlan],
  );

  return <SiteContext value={value}>{children}</SiteContext>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
