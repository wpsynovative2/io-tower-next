import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import { buttonVariants } from "./ui/button";
import { SectionEyebrow, Wordmark } from "./ui/primitives";
import { Reveal } from "./ui/reveal";
import { MotionFilm } from "./films";
import { EnquiryForm } from "./enquiry-form";

const contactLink = buttonVariants({ variant: "link", className: "h-auto p-0 text-ink-foreground" });

export function Enquiry() {
  return (
    <section id="enquire" aria-labelledby="enq-h" className="section-space enquiry-section relative isolate overflow-hidden">
      <MotionFilm backdrop />
      <div className="site-container relative z-10 grid gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <SectionEyebrow number="07">Enquiries</SectionEyebrow>
          <h2 id="enq-h" className="section-title mt-6 max-w-md">
            {site.headings.enquiry}
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
            Book a site visit or enquire about a 4,700 sq. ft. full-floor office. One office per floor. Enquire for
            pricing and availability.
          </p>
          <div className="mt-10 flex flex-col items-start gap-4">
            <a href={site.phoneHref} className={contactLink}>
              <Phone />
              {site.phoneDisplay}
              <ArrowUpRight />
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={contactLink}>
              <MessageCircle />
              WhatsApp us
              <ArrowUpRight />
            </a>
          </div>
          <div className="mt-12 h-px w-20 bg-primary" />
          <Wordmark className="mt-8 block text-4xl text-ink-muted/40" />
        </Reveal>
        <Reveal delay={100}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
