"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Wordmark } from "./ui/primitives";
import { useSite } from "./site-provider";

export function SiteHeader() {
  const { enquire } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-ink-border text-ink-foreground transition-colors duration-500",
        scrolled || menuOpen ? "bg-ink/95 backdrop-blur-xl" : "bg-ink/15",
      )}
    >
      <div className="site-container flex h-20 items-center justify-between gap-4">
        <a href="#top" aria-label="I/O Tower home" className="flex items-center gap-4">
          <Wordmark className="text-xl" />
          <span className="hidden border-l border-ink-border pl-4 text-[9px] leading-relaxed text-ink-muted xl:block">
            BY PRANAV
            <br />
            CONSTRUCTIONS
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-7 text-xs">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-primary">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => enquire("Site Visit")}
            className={buttonVariants({
              variant: "architecturalOutline",
              className: "hidden h-10 px-5 text-xs sm:inline-flex",
            })}
          >
            Book a Site Visit <ArrowUpRight />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={buttonVariants({ variant: "ghost", size: "icon", className: "lg:hidden" })}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="site-container border-t border-ink-border pb-6">
          <ul className="divide-y divide-ink-border">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-lg"
                >
                  {item.label}
                  <ArrowUpRight className="size-4 text-primary" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
