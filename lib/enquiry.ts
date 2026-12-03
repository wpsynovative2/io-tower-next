import { INTERESTS, type Interest } from "./site";

/** Validation shared by the enquiry form (client) and the /api/enquiry route (server). */

export type EnquiryField = "name" | "mobile" | "email" | "interest" | "consent";
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export interface Enquiry {
  name: string;
  mobile: string;
  email: string;
  interest: Interest;
  consent: true;
}

export type EnquiryResult = { ok: true; data: Enquiry } | { ok: false; errors: EnquiryErrors };

const MOBILE_RE = /^\+?[0-9\s-]{10,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export function validateEnquiry(input: Record<string, unknown>): EnquiryResult {
  const errors: EnquiryErrors = {};

  const name = str(input.name);
  if (name.length < 2) errors.name = "Please enter your name";
  else if (name.length > 100) errors.name = "Name must be 100 characters or fewer";

  const mobile = str(input.mobile);
  if (!MOBILE_RE.test(mobile)) errors.mobile = "Enter a valid mobile number";

  const email = str(input.email);
  if (email && (email.length > 255 || !EMAIL_RE.test(email))) errors.email = "Enter a valid email";

  const interest = str(input.interest);
  if (!(INTERESTS as readonly string[]).includes(interest)) errors.interest = "Select your interest";

  if (input.consent !== true) errors.consent = "Please agree to be contacted";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { name, mobile, email, interest: interest as Interest, consent: true } };
}
