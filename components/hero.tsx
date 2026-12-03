"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DISCLAIMER, media, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { useSite } from "./site-provider";

const istFormatter = () =>
  new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  });

function useIstClock() {
  const [time, setTime] = useState("--:--:-- IST");
  useEffect(() => {
    const fmt = istFormatter();
    const tick = () => setTime(`${fmt.format(new Date())} IST`);
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Hero() {
  const { enquire } = useSite();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const time = useIstClock();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches || document.hidden) video.pause();
    };
    sync();
    // The film may already be playing if autoplay started before hydration.
    if (!video.paused && video.readyState >= 2) setPlaying(true);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-h"
      className="cinema-hero relative isolate overflow-hidden bg-ink text-ink-foreground"
    >
      <Image
        src={media.towerDusk.src}
        width={media.towerDusk.width}
        height={media.towerDusk.height}
        alt="I/O Tower — illuminated tower elevation at dusk"
        preload
        fetchPriority="high"
        sizes="(max-width: 767px) 100vw, 72vw"
        className="hero-project-image absolute -z-20"
      />
      <video
        ref={videoRef}
        className={cn(
          "absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0",
        )}
        src={media.film}
        poster={media.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Cinematic film of I/O Tower"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className={cn("hero-veil absolute inset-0 -z-10", !playing && "hero-image-veil")} />
      <div aria-hidden className="hero-scrim absolute inset-x-0 bottom-0 -z-10 h-[70%]" />
      <div aria-hidden className="hud-grid absolute inset-0 -z-10" />
      <div aria-hidden className="hud-scan absolute inset-x-0 top-0 -z-10 h-32" />

      <div className="site-container relative flex h-full flex-col pb-8 pt-28 md:pt-32">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <div className="hud-panel w-fit px-4 py-3">
            <p className="eyebrow flex items-center gap-2 text-primary">
              <span className="status-mark" />
              {site.hero.telemetry}
            </p>
            <p className="mt-2 font-mono text-xs text-ink-foreground">{site.hero.location}</p>
          </div>
          <dl className="hud-panel hidden grid-cols-3 divide-x divide-ink-border md:grid">
            {(
              [
                ["COORD", site.hero.coordinates],
                ["ARRIVAL", site.hero.arrival],
                ["LOCAL", time],
              ] as const
            ).map(([term, value]) => (
              <div key={term} className="px-4 py-3">
                <dt className="text-[9px] text-ink-muted">{term}</dt>
                <dd className="mt-1 font-mono text-[11px] text-signal">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="flex justify-between font-mono text-[9px] text-signal md:hidden">
            <span>{site.hero.coordinates}</span>
            <span>{time}</span>
          </p>
        </div>

        <div aria-hidden className="hud-elevation absolute right-10 top-[34%] hidden h-[34%] lg:block">
          <span>{site.hero.elevationLabel}</span>
          {site.hero.elevationMarkers.map((marker) => (
            <i key={marker}>{marker}</i>
          ))}
        </div>

        <div className="mt-auto max-w-5xl">
          <Reveal>
            <p className="mb-4 font-mono text-xs text-primary md:text-sm">{site.hero.strapline}</p>
            <h1 id="hero-h" className="hero-title metallic-text">
              {site.hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-sm leading-relaxed text-ink-foreground/85 md:text-base">
                {site.hero.copy}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => enquire("Site Visit")}
                  className={buttonVariants({ variant: "architectural", className: "h-12 px-6 text-xs" })}
                >
                  Book a Site Visit <ArrowUpRight />
                </button>
                <a
                  href="#floor-plans"
                  className={buttonVariants({ variant: "architecturalOutline", className: "h-12 px-6 text-xs" })}
                >
                  Explore Floor Plans <ArrowUpRight />
                </a>
              </div>
            </div>
            <p className="mt-6 text-[9px] text-ink-muted">{DISCLAIMER}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
