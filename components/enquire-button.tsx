"use client";

import type { ReactNode } from "react";
import type { Interest } from "@/lib/site";
import { useSite } from "./site-provider";

/** A button that pre-selects an interest and jumps to the enquiry form. */
export function EnquireButton({
  interest,
  className,
  children,
}: {
  interest: Interest;
  className?: string;
  children: ReactNode;
}) {
  const { enquire } = useSite();
  return (
    <button type="button" onClick={() => enquire(interest)} className={className}>
      {children}
    </button>
  );
}
