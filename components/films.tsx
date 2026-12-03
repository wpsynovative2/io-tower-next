"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";
import { DISCLAIMER, media, site } from "@/lib/site";
import { buttonVariants } from "./ui/button";

/** Fixed, dimmed film that sits behind the whole page. */
export function BackgroundFilm() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches || document.hidden) video.pause();
      else video.play().catch(() => undefined);
    };
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  return (
    <div aria-hidden className="background-film">
      <video
        ref={ref}
        src={media.film}
        poster={media.poster}
        muted
        loop
        playsInline
        preload="metadata"
        tabIndex={-1}
      />
    </div>
  );
}

/**
 * Showcase film. Plays while in view (unless the visitor paused it or prefers reduced motion).
 * `backdrop` renders the faint ambient version used behind the enquiry section.
 */
export function MotionFilm({ backdrop = false }: { backdrop?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !motion.matches && !pausedByUser.current) {
          video.play().catch(() => setPlaying(false));
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(container);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      pausedByUser.current = false;
      video.play().catch(() => setPlaying(false));
    } else {
      pausedByUser.current = true;
      video.pause();
    }
  };

  const filmName = backdrop ? "booking film" : "showcase film";

  return (
    <div
      ref={containerRef}
      className={backdrop ? "ambient-film absolute inset-0" : "motion-film relative isolate bg-carbon"}
    >
      <video
        ref={videoRef}
        src={media.film}
        poster={media.poster}
        muted
        loop
        playsInline
        preload="none"
        className={
          backdrop
            ? "absolute inset-0 h-full w-full object-cover opacity-15"
            : "absolute inset-0 -z-10 h-full w-full object-cover"
        }
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={backdrop ? site.film.backdropLabel : site.film.title}
      />

      {backdrop ? (
        <p className="absolute bottom-5 left-5 z-20 text-[9px] text-ink-muted md:left-12">{DISCLAIMER}</p>
      ) : (
        <>
          <div className="hero-veil absolute inset-0 -z-10" />
          <div aria-hidden className="film-scrim absolute inset-0 -z-10" />
          <div className="site-container flex h-full flex-col justify-between py-8 md:py-12">
            <p className="eyebrow text-signal">{site.film.label}</p>
            <div>
              <h2 className="font-display text-4xl text-ink-foreground md:text-6xl">{site.film.title}</h2>
              <p className="mt-3 text-[10px] text-ink-muted">{DISCLAIMER}</p>
            </div>
          </div>
        </>
      )}

      <div
        className={
          backdrop
            ? "absolute right-5 top-6 z-20 flex items-center gap-2 md:right-12"
            : "absolute bottom-8 right-5 flex items-center gap-2 md:bottom-12 md:right-12"
        }
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${playing ? "Pause" : "Play"} ${filmName}`}
          title={playing ? "Pause film" : "Play film"}
          className={buttonVariants({ variant: "architecturalOutline", size: "icon" })}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        {!backdrop && (
          <button
            type="button"
            onClick={() => void containerRef.current?.requestFullscreen().catch(() => undefined)}
            aria-label="Expand showcase film"
            title="Expand film"
            className={buttonVariants({ variant: "architecturalOutline", size: "icon" })}
          >
            <Maximize2 />
          </button>
        )}
      </div>
    </div>
  );
}
