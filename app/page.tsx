import { ArchitectureStack } from "@/components/architecture-stack";
import { Enquiry } from "@/components/enquiry";
import { BackgroundFilm, MotionFilm } from "@/components/films";
import { FloorPlans } from "@/components/floor-plans";
import { Hero } from "@/components/hero";
import { MobileActions } from "@/components/mobile-actions";
import {
  Gallery,
  Interiors,
  Location,
  Offices,
  Overview,
  ProjectFacts,
  SiteFooter,
} from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import { SiteProvider } from "@/components/site-provider";
import { SectionEyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: site.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Mumbai",
    postalCode: "400104",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", ...site.geo },
  telephone: site.phoneDisplay,
};

export default function Home() {
  return (
    <SiteProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="site-shell pb-16 md:pb-0">
        <BackgroundFilm />
        <SiteHeader />
        <main>
          <Hero />
          <ProjectFacts />
          <Overview />

          <section id="architecture" aria-labelledby="arch-h" className="section-space architecture-section">
            <div className="site-container">
              <Reveal>
                <SectionEyebrow number="02">Architectural stack</SectionEyebrow>
                <h2 id="arch-h" className="section-title mt-6">
                  {site.architecture.heading}
                </h2>
              </Reveal>
              <Reveal className="mt-12">
                <ArchitectureStack />
              </Reveal>
            </div>
          </section>

          <Offices />

          <section id="floor-plans" aria-labelledby="plans-h" className="section-space scanner-section">
            <div className="site-container">
              <Reveal>
                <SectionEyebrow number="04">Commercial floor plans</SectionEyebrow>
                <div className="section-title-row">
                  <h2 id="plans-h" className="section-title">
                    {site.headings.plans}
                  </h2>
                  <span className="text-xs text-ink-muted">I/O TOWER / COMMERCIAL</span>
                </div>
              </Reveal>
              <Reveal className="mt-12">
                <FloorPlans />
              </Reveal>
            </div>
          </section>

          <section aria-label={site.film.title}>
            <MotionFilm />
          </section>

          <Interiors />
          <Gallery />
          <Location />
          <Enquiry />
        </main>
        <SiteFooter />
        <MobileActions />
      </div>
    </SiteProvider>
  );
}
