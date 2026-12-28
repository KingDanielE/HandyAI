/**
 * Waitlist validation shared by the browser form and the API route,
 * so both sides always apply exactly the same rules.
 */
import { roles, unitRanges, type Role, type UnitRange } from "@/content/translations";

export const waitlistFields = ["name", "phone", "email", "company", "units", "role"] as const;
export type WaitlistField = (typeof waitlistFields)[number];

export type FieldError = "required" | "invalidEmail" | "invalidPhone" | "tooLong" | "invalidOption";
export type FieldErrors = Partial<Record<WaitlistField, FieldError>>;

/** Name of the hidden honeypot input. Humans never see it; naive bots fill it in. */
export const HONEYPOT_FIELD = "website";

/** JSON shape returned by POST /api/waitlist. */
export type WaitlistResponse =
  | { ok: true }
  | { ok: false; error: "validation"; fields: FieldErrors }
  | { ok: false; error: "rate_limited" | "bad_request" | "server" };

export type WaitlistData = {
  name: string;
  phone: string;
  email: string;
  company: string;
  units: UnitRange;
  role: Role;
};

const MAX_LEN: Record<WaitlistField, number> = {
  name: 100,
  phone: 25,
  email: 254,
  company: 120,
  units: 10,
  role: 20,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Strips spaces, dashes, dots and brackets: "050-123 4567" -> "0501234567". */
export function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-().]/g, "");
}

/** Accepts Israeli numbers (05X..., 0X..., +972...) and other international numbers (+...). */
export function isValidPhone(phone: string): boolean {
  const p = normalizePhone(phone);
  return /^(?:\+972|972|0)[2-9]\d{7,8}$/.test(p) || /^\+[1-9]\d{7,14}$/.test(p);
}

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateWaitlist(
  raw: Record<string, unknown>,
): { ok: true; data: WaitlistData } | { ok: false; errors: FieldErrors } {
  const v = Object.fromEntries(waitlistFields.map((f) => [f, str(raw[f])])) as Record<WaitlistField, string>;
  const errors: FieldErrors = {};

  for (const f of waitlistFields) {
    if (v[f].length > MAX_LEN[f]) errors[f] = "tooLong";
  }

  if (!v.name) errors.name ??= "required";

  if (!v.phone) errors.phone ??= "required";
  else if (!isValidPhone(v.phone)) errors.phone ??= "invalidPhone";

  if (!v.email) errors.email ??= "required";
  else if (!EMAIL_RE.test(v.email)) errors.email ??= "invalidEmail";

  // company is optional (landlords often don't have one)

  if (!v.units) errors.units ??= "required";
  else if (!(unitRanges as readonly string[]).includes(v.units)) errors.units = "invalidOption";

  if (!v.role) errors.role ??= "required";
  else if (!(roles as readonly string[]).includes(v.role)) errors.role = "invalidOption";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name: v.name,
      phone: normalizePhone(v.phone),
      email: v.email.toLowerCase(),
      company: v.company,
      units: v.units as UnitRange,
      role: v.role as Role,
    },
  };
}
