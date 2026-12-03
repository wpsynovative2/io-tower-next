"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { useSite } from "./site-provider";

const item = "flex h-16 flex-1 flex-col items-center justify-center gap-1 rounded-none text-[10px]";

/** Sticky call / WhatsApp / book bar shown on small screens. */
export function MobileActions() {
  const { enquire } = useSite();
  return (
    <nav
      aria-label="Quick actions"
      className="mobile-actions fixed inset-x-0 bottom-0 z-50 flex border-t border-ink-border bg-ink/95 backdrop-blur-md md:hidden"
    >
      <a href={site.phoneHref} className={buttonVariants({ variant: "ghost", className: item })}>
        <Phone />
        Call
      </a>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ variant: "ghost", className: cn(item, "border-x border-ink-border") })}
      >
        <MessageCircle />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => enquire("Site Visit")}
        className={buttonVariants({ variant: "architectural", className: item })}
      >
        <CalendarCheck />
        Book Visit
      </button>
    </nav>
  );
}
