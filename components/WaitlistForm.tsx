"use client";

import { useRef, useState, type FormEvent } from "react";
import { roles, unitRanges, type Dictionary, type Locale } from "@/content/translations";
import {
  HONEYPOT_FIELD,
  validateWaitlist,
  waitlistFields,
  type FieldErrors,
  type WaitlistField,
  type WaitlistResponse,
} from "@/lib/validation";
import { AlertIcon, CheckIcon, ChevronDownIcon } from "./icons";
import { buttonPrimary } from "./ui";

type Status = "idle" | "submitting" | "success" | "error";
type FormError = "formInvalid" | "rateLimited" | "generic";

const emptyValues = Object.fromEntries(waitlistFields.map((f) => [f, ""])) as Record<WaitlistField, string>;

const inputBase =
  "block w-full rounded-xl border bg-surface px-4 py-3 text-base text-text placeholder:text-muted/70 transition-colors focus:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30";

export function WaitlistForm({ t, locale }: { t: Dictionary["waitlist"]; locale: Locale }) {
  const [values, setValues] = useState(emptyValues);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<FormError | null>(null);
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  function update(field: WaitlistField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    // After the first submit attempt, re-check fields live so errors clear as they're fixed.
    if (attempted) {
      const result = validateWaitlist(next);
      setErrors(result.ok ? {} : result.errors);
    }
  }

  function focusFirstError(errs: FieldErrors) {
    const first = waitlistFields.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setAttempted(true);
    setFormError(null);

    const result = validateWaitlist(values);
    if (!result.ok) {
      setErrors(result.errors);
      setFormError("formInvalid");
      focusFirstError(result.errors);
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot, locale }),
      });
      const data = (await res.json().catch(() => null)) as WaitlistResponse | null;

      if (res.ok && data?.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }

      setStatus("error");
      if (data && !data.ok && data.error === "validation") {
        setErrors(data.fields);
        setFormError("formInvalid");
        focusFirstError(data.fields);
      } else if (res.status === 429) {
        setFormError("rateLimited");
      } else {
        setFormError("generic");
      }
    } catch {
      setStatus("error");
      setFormError("generic");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-accent/40 bg-surface p-8 text-center sm:p-10">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent-soft text-accent-text">
          <CheckIcon className="size-6" />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-4 text-2xl font-bold focus:outline-none">
          {t.successTitle}
        </h3>
        <p className="mt-2 text-muted">{t.successBody}</p>
      </div>
    );
  }

  const errorId = (f: WaitlistField) => `${f}-error`;
  const fieldProps = (f: WaitlistField) => ({
    id: f,
    name: f,
    value: values[f],
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? errorId(f) : undefined,
    className: `${inputBase} ${errors[f] ? "border-red-600 dark:border-red-400" : "border-border"}`,
  });

  const fieldError = (field: WaitlistField) => {
    const err = errors[field];
    return err ? (
      <p id={errorId(field)} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700 dark:text-red-400">
        <AlertIcon className="size-4 shrink-0" />
        {t.errors[err]}
      </p>
    ) : null;
  };

  const label = (field: WaitlistField, optional = false) => (
    <label htmlFor={field} className="mb-1.5 block text-sm font-semibold">
      {t.fields[field]}
      {optional ? (
        <span className="ms-1 font-normal text-muted">{t.optional}</span>
      ) : (
        <span aria-hidden="true" className="ms-0.5 text-accent-text">
          *
        </span>
      )}
    </label>
  );

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-3xl border border-border bg-surface p-6 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {label("name")}
          <input {...fieldProps("name")} type="text" autoComplete="name" required maxLength={100} onChange={(e) => update("name", e.target.value)} />
          {fieldError("name")}
        </div>

        <div>
          {label("phone")}
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            required
            maxLength={25}
            placeholder={t.phonePlaceholder}
            className={`${fieldProps("phone").className} rtl:text-right`}
            onChange={(e) => update("phone", e.target.value)}
          />
          {fieldError("phone")}
        </div>

        <div>
          {label("email")}
          <input
            {...fieldProps("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            required
            maxLength={254}
            placeholder={t.emailPlaceholder}
            className={`${fieldProps("email").className} rtl:text-right`}
            onChange={(e) => update("email", e.target.value)}
          />
          {fieldError("email")}
        </div>

        <div className="sm:col-span-2">
          {label("company", true)}
          <input {...fieldProps("company")} type="text" autoComplete="organization" maxLength={120} onChange={(e) => update("company", e.target.value)} />
          {fieldError("company")}
        </div>

        <div>
          {label("units")}
          <div className="relative">
            <select {...fieldProps("units")} required className={`${fieldProps("units").className} appearance-none pe-11`} onChange={(e) => update("units", e.target.value)}>
              <option value="">{t.selectPlaceholder}</option>
              {unitRanges.map((u) => (
                <option key={u} value={u}>
                  {t.unitOptions[u]}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          </div>
          {fieldError("units")}
        </div>

        <div>
          {label("role")}
          <div className="relative">
            <select {...fieldProps("role")} required className={`${fieldProps("role").className} appearance-none pe-11`} onChange={(e) => update("role", e.target.value)}>
              <option value="">{t.selectPlaceholder}</option>
              {roles.map((r) => (
                <option key={r} value={r}>
                  {t.roleOptions[r]}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          </div>
          {fieldError("role")}
        </div>

        {/* Honeypot: invisible to people and screen readers, tempting to bots. */}
        <div aria-hidden="true" className="absolute -start-[10000px] h-px w-px overflow-hidden">
          <label htmlFor={HONEYPOT_FIELD}>{t.honeypotLabel}</label>
          <input
            id={HONEYPOT_FIELD}
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
      </div>

      {formError && (
        <p role="alert" className="mt-6 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800 dark:bg-red-950/50 dark:text-red-300">
          <AlertIcon className="size-5 shrink-0" />
          {t.errors[formError]}
        </p>
      )}

      <button type="submit" disabled={status === "submitting"} className={`${buttonPrimary} mt-7 w-full disabled:cursor-wait disabled:opacity-70`}>
        {status === "submitting" ? t.submitting : t.submit}
      </button>

      <p className="mt-4 text-center text-sm text-muted">{t.privacyNote}</p>
    </form>
  );
}
