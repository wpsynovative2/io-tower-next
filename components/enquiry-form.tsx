"use client";

import { useState, type SubmitEvent } from "react";
import { ArrowUpRight, Check, LoaderCircle, Send } from "lucide-react";
import { validateEnquiry, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry";
import { INTERESTS, site, type Interest } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { useSite } from "./site-provider";

const inputClass =
  "console-input mt-2 w-full rounded-none border border-ink-border bg-ink/45 px-4 py-3 text-base text-ink-foreground placeholder:text-ink-muted/60 focus:border-primary focus:outline-none";
const labelClass = "eyebrow text-ink-muted";

type Status = "idle" | "submitting" | "sent";

export function EnquiryForm() {
  const { interest, setInterest } = useSite();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const input = {
      name: fd.get("name"),
      mobile: fd.get("mobile"),
      email: fd.get("email") ?? "",
      interest,
      consent: fd.get("consent") === "on",
      company: fd.get("company") ?? "", // honeypot
    };

    const result = validateEnquiry(input);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setStatus("submitting");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, company: input.company }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; errors?: EnquiryErrors } | null;
      if (res.ok && body?.ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (body?.errors) setErrors(body.errors);
      throw new Error("Enquiry was not accepted");
    } catch {
      setStatus("idle");
      setSubmitError(`We couldn’t send your enquiry. Please try again, or call ${site.phoneDisplay}.`);
    }
  };

  const fieldError = (field: EnquiryField) =>
    errors[field] && (
      <p id={`${field}-err`} className="mt-1.5 text-xs text-bronze-glow">
        {errors[field]}
      </p>
    );

  if (status === "sent") {
    return (
      <div className="enquiry-console p-8" role="status">
        <p className="font-serif text-3xl">Thank you.</p>
        <p className="mt-3 text-sm text-ink-muted">
          Your enquiry has reached our sales team &mdash; we&rsquo;ll be in touch shortly. Prefer to talk? Call{" "}
          {site.phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={buttonVariants({ variant: "link", className: "mt-6 p-0" })}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="enquiry-console grid gap-5 p-5 md:p-8">
      <div className="flex items-center justify-between gap-4 border-b border-ink-border pb-5">
        <p className="eyebrow text-signal">{site.enquiry.label}</p>
        <span className="flex items-center gap-2 font-mono text-[9px] text-primary">
          <span className="status-mark" />
          {site.enquiry.ready}
        </span>
      </div>

      <fieldset>
        <legend className={labelClass}>{site.enquiry.quickSelect}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTERESTS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={interest === option}
              onClick={() => setInterest(option)}
              className={buttonVariants({
                variant: "architecturalOutline",
                className: cn(
                  "h-10 px-4 text-xs",
                  interest === option && "border-primary bg-primary/15 text-primary shadow-glow",
                ),
              })}
            >
              {interest === option && <Check />}
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={inputClass}
          aria-invalid={!!errors.name}
          aria-describedby="name-err"
        />
        {fieldError("name")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="mobile" className={labelClass}>
            Mobile number
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={inputClass}
            aria-invalid={!!errors.mobile}
            aria-describedby="mobile-err"
          />
          {fieldError("mobile")}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            aria-describedby="email-err"
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="interest" className={labelClass}>
          I&rsquo;m interested in
        </label>
        <select
          id="interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value as Interest)}
          className={`${inputClass} appearance-none bg-ink`}
        >
          {INTERESTS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {fieldError("interest")}
      </div>

      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-ink-muted">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-4 w-4 accent-primary"
            aria-describedby="consent-err"
          />
          I agree to be contacted by Pranav Constructions (PCPL) about I/O Tower by call, SMS or WhatsApp.
        </label>
        {fieldError("consent")}
      </div>

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className={buttonVariants({ variant: "architectural", className: "mt-2 h-12 justify-between px-6 text-xs" })}
      >
        <span className="flex items-center gap-2">
          {submitting ? <LoaderCircle className="animate-spin" /> : <Send />}
          {submitting ? "Sending…" : site.enquiry.dispatch}
        </span>{" "}
        <ArrowUpRight />
      </button>

      {submitError && (
        <p role="alert" className="-mt-2 text-xs text-bronze-glow">
          {submitError}
        </p>
      )}
    </form>
  );
}
