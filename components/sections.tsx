import Image from "next/image";
import { ArrowUpRight, Download, MapPin, MoveUpRight } from "lucide-react";
import { media, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Disclaimer, SectionEyebrow, Wordmark } from "./ui/primitives";
import { Reveal } from "./ui/reveal";
import { EnquireButton } from "./enquire-button";
import { RouteRadar } from "./route-radar";

/* Static (server-rendered) sections. Interactive pieces are imported client components. */

export function ProjectFacts() {
  return (
    <section aria-label="Project facts" className="border-y border-ink-border bg-ink">
      <dl className="site-container grid grid-cols-2 md:grid-cols-4">
        {site.facts.map((fact, i) => (
          <div
            key={fact.label}
            className={cn(
              "border-ink-border py-7 pr-3 md:py-9",
              i > 0 && "md:border-l md:pl-8",
              i % 2 === 1 && "border-l pl-5",
              i < 2 && "border-b md:border-b-0",
            )}
          >
            <dt className="mb-4 text-[10px] uppercase text-ink-muted">{fact.label}</dt>
            <dd className="flex flex-wrap items-baseline gap-2">
              <span className="font-display text-3xl text-ink-foreground lg:text-4xl">{fact.value}</span>
              <span className="text-xs text-primary">{fact.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Overview() {
  return (
    <section id="overview" aria-labelledby="ov-h" className="section-space">
      <div className="site-container">
        <Reveal>
          <SectionEyebrow number="01">The address</SectionEyebrow>
          <div className="section-title-row">
            <h2 id="ov-h" className="section-title max-w-2xl">
              {site.overview.heading}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">{site.overview.copy}</p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Reveal>
            <figure className="relative">
              <Image
                src={media.towerDay.src}
                width={media.towerDay.width}
                height={media.towerDay.height}
                alt="I/O Tower daylight tower elevation"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="aspect-[7/8] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/85 px-5 py-4 text-xs">
                <span>I/O Tower / Elevation</span>
                <Disclaimer />
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-between">
            <ul className="divide-y divide-ink-border border-t border-ink-border">
              {site.overview.specs.map((spec, i) => (
                <li key={spec} className="flex items-center gap-5 py-5 text-sm">
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  {spec}
                  <MoveUpRight className="ml-auto size-4 shrink-0 text-ink-muted" />
                </li>
              ))}
            </ul>
            <figure className="mt-8">
              <Image
                src={media.arrival.src}
                width={media.arrival.width}
                height={media.arrival.height}
                alt="I/O Tower landscaped arrival — project rendering"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[3/2] w-full object-cover"
              />
              <Disclaimer className="mt-2" />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Offices() {
  return (
    <section id="offices" aria-labelledby="off-h" className="section-space border-t border-ink-border bg-secondary">
      <div className="site-container">
        <Reveal>
          <SectionEyebrow number="03">Office spaces</SectionEyebrow>
          <div className="section-title-row">
            <h2 id="off-h" className="section-title">
              {site.headings.offices}
            </h2>
            <p className="text-xs text-ink-muted">Enquire for pricing and availability.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-12">
          {site.offices.map((office, i) => (
            <Reveal key={office.title} delay={i * 100}>
              <article className="group grid items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className="relative overflow-hidden">
                  <Image
                    src={office.image.src}
                    width={office.image.width}
                    height={office.image.height}
                    alt={office.imageAlt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 border border-ink-border bg-ink/80 px-3 py-2 font-mono text-[10px] text-ink-foreground">
                    0{i + 1} / FULL FLOOR
                  </span>
                  <Disclaimer className="absolute bottom-0 left-0 bg-ink/85 px-4 py-2" />
                </div>
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-3xl">{office.title}</h3>
                    <ArrowUpRight className="size-6 shrink-0 text-primary" />
                  </div>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">{office.copy}</p>
                  <EnquireButton
                    interest={office.interest}
                    className={buttonVariants({
                      variant: "link",
                      className: "mt-5 h-auto justify-start p-0 text-xs no-underline",
                    })}
                  >
                    {office.cta}
                    <ArrowUpRight />
                  </EnquireButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Interiors() {
  const [lead, ...rest] = site.interiors;
  return (
    <section aria-labelledby="int-h" className="section-space">
      <div className="site-container">
        <Reveal>
          <SectionEyebrow number="04b">Office interiors</SectionEyebrow>
          <h2 id="int-h" className="section-title mt-6">
            Workplaces, reimagined.
          </h2>
        </Reveal>
        <Reveal className="mt-12">
          <figure className="overflow-hidden">
            <Image
              src={lead.image.src}
              width={lead.image.width}
              height={lead.image.height}
              alt={lead.caption}
              sizes="(min-width: 1536px) 1440px, 100vw"
              className="aspect-[16/9] w-full object-cover"
            />
            <Disclaimer className="mt-2" />
          </figure>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {rest.map((item, i) => (
            <Reveal key={item.image.src} delay={i * 80}>
              <figure className="overflow-hidden">
                <Image
                  src={item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.caption}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <Disclaimer className="mt-2" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section aria-labelledby="gal-h" className="section-space">
      <div className="site-container">
        <Reveal>
          <SectionEyebrow number="05">Gallery</SectionEyebrow>
          <h2 id="gal-h" className="section-title mt-6">
            {site.headings.gallery}
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {site.gallery.map((item, i) => (
            <Reveal key={item.caption} delay={i * 80}>
              <figure>
                <div className="overflow-hidden">
                  <Image
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.caption}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={cn(
                      "w-full object-cover transition-transform duration-1000 hover:scale-105",
                      item.portrait ? "aspect-[7/8]" : "aspect-[3/2]",
                    )}
                  />
                </div>
                <figcaption className="mt-4 border-t border-ink-border pt-3">
                  <p className="text-xs leading-relaxed">{item.caption}</p>
                  <Disclaimer className="mt-2" />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="location" aria-labelledby="loc-h" className="section-space border-y border-ink-border bg-secondary">
      <div className="site-container grid gap-14">
        <Reveal>
          <SectionEyebrow number="06">Connected to the city</SectionEyebrow>
          <h2 id="loc-h" className="section-title mt-6">
            {site.location.heading}
          </h2>
          <address className="mt-8 flex max-w-sm gap-3 text-sm leading-relaxed not-italic text-ink-muted">
            <MapPin className="size-5 shrink-0 text-primary" />
            {site.address}
          </address>
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "architecturalOutline", className: "mt-8 h-12 px-6 text-xs" })}
          >
            Get Directions
            <ArrowUpRight />
          </a>
        </Reveal>
        <Reveal delay={100}>
          <RouteRadar />
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border bg-secondary py-12">
      <div className="site-container">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Wordmark className="text-3xl" />
            <p className="mt-3 text-xs text-ink-muted">by {site.developer}</p>
            <address className="mt-5 max-w-xs text-xs leading-relaxed not-italic text-ink-muted">
              {site.address}
            </address>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">MahaRERA</p>
            <a href={site.rera.url} target="_blank" rel="noopener noreferrer" className="mt-4 block text-xs">
              Registration No. {site.rera.number}
              <ArrowUpRight className="ml-1 inline size-3 text-primary" />
            </a>
            <a href={site.phoneHref} className="mt-4 block text-xs">
              {site.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Project brochure</p>
            <a
              href={site.brochure.url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "link",
                className: "mt-4 h-auto whitespace-normal p-0 text-left text-xs leading-relaxed",
              })}
            >
              <Download />
              {site.brochure.label}
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-ink-border pt-6">
          <Disclaimer />
          <a href="#top" className="flex items-center gap-2 text-[10px] text-ink-muted">
            I/O TOWER / MUMBAI
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
