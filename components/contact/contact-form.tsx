"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { IconCheck, IconChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "phone" | "type" | "budget" | "message";

type FormState = {
  name: string;
  email: string;
  phone: string;
  type: string;
  budget: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  phone: "",
  type: "",
  budget: "",
  message: "",
};

const PROJECT_TYPES = [
  "Full apartment / home interior",
  "Single room / renovation",
  "Office, showroom or restaurant",
  "Custom furniture only",
  "Something else",
];

const BUDGETS = [
  "Under Tk 5 lakh",
  "Tk 5 — 15 lakh",
  "Tk 15 — 30 lakh",
  "Tk 30 lakh+",
  "Prefer to discuss",
];

function validate(field: FieldName, value: string): string | undefined {
  switch (field) {
    case "name":
      return value.trim().length < 2 ? "Please tell us your name" : undefined;
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? undefined
        : "Please enter a valid email address";
    case "message":
      return value.trim().length < 20
        ? "A few more words, please — at least a sentence about your project"
        : undefined;
    default:
      return undefined;
  }
}

const inputClasses = (error?: string) =>
  cn(
    "w-full border-b bg-transparent py-3 font-sans text-body text-ink transition-colors duration-300 placeholder:text-stone/60 focus:outline-none",
    error ? "border-clay" : "border-ink/25 focus:border-moss",
  );

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");

  const set = (field: FieldName) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    if (touched[field]) {
      setErrors((errs) => ({ ...errs, [field]: validate(field, value) }));
    }
  };

  const blur = (field: FieldName) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((errs) => ({ ...errs, [field]: validate(field, form[field]) }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<FieldName, string>> = {};
    (["name", "email", "message"] as FieldName[]).forEach((field) => {
      const error = validate(field, form[field]);
      if (error) nextErrors[field] = error;
    });
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    setReference(`IR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
    window.setTimeout(() => setStatus("sent"), 900);
  };

  if (status === "sent") {
    return (
      <div
        className="animate-fade-up flex min-h-[28rem] flex-col items-center justify-center border border-line bg-cream px-8 py-16 text-center"
        role="status"
      >
        <span className="grid size-16 place-items-center rounded-full bg-leaf text-charcoal">
          <IconCheck className="size-7" />
        </span>
        <h3 className="mt-8 font-display uppercase text-h2 text-ink">Thank you, {form.name.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-sm font-sans text-body text-ink-soft">
          Your enquiry has landed in the studio inbox. We read everything personally and will reply
          within two business days.
        </p>
        <p className="mt-8 font-sans text-caption uppercase text-stone">
          Reference · {reference}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-9">
      <div className="grid gap-9 sm:grid-cols-2 sm:gap-8">
        <div>
          <label
            htmlFor="cf-name"
            className="mb-2 block font-sans text-label uppercase font-semibold text-ink-soft"
          >
            Name *
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            onBlur={blur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
            placeholder="Your full name"
            className={inputClasses(errors.name)}
          />
          {errors.name && (
            <p id="cf-name-error" role="alert" className="mt-2 font-sans text-caption uppercase text-clay">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-email"
            className="mb-2 block font-sans text-label uppercase font-semibold text-ink-soft"
          >
            Email *
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            onBlur={blur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
            placeholder="jane@example.com"
            className={inputClasses(errors.email)}
          />
          {errors.email && (
            <p id="cf-email-error" role="alert" className="mt-2 font-sans text-caption uppercase text-clay">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-phone"
            className="mb-2 block font-sans text-label uppercase font-semibold text-ink-soft"
          >
            Phone
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+880 1XXX-XXXXXX"
            className={inputClasses()}
          />
        </div>

        <div>
          <label
            htmlFor="cf-type"
            className="mb-2 block font-sans text-label uppercase font-semibold text-ink-soft"
          >
            Project type
          </label>
          <div className="relative">
            <select
              id="cf-type"
              value={form.type}
              onChange={set("type")}
              className={cn(inputClasses(), "appearance-none pr-8", !form.type && "text-stone/60")}
            >
              <option value="">Select a type</option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <IconChevronDown className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-stone" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="cf-budget"
            className="mb-2 block font-sans text-label uppercase font-semibold text-ink-soft"
          >
            Indicative budget
          </label>
          <div className="relative">
            <select
              id="cf-budget"
              value={form.budget}
              onChange={set("budget")}
              className={cn(inputClasses(), "appearance-none pr-8", !form.budget && "text-stone/60")}
            >
              <option value="">Select a range</option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <IconChevronDown className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-stone" />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-message"
          className="mb-2 block font-sans text-label uppercase font-semibold text-ink-soft"
        >
          About your project *
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={form.message}
          onChange={set("message")}
          onBlur={blur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          placeholder="The space, the area, the timeline — and how you want to feel in it."
          className={cn(inputClasses(errors.message), "resize-none")}
        />
        {errors.message && (
          <p id="cf-message-error" role="alert" className="mt-2 font-sans text-caption uppercase text-clay">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-caption uppercase text-stone">
          * Required — we reply within two business days
        </p>
        <Button type="submit" variant="primary" disabled={status === "sending"} className="sm:min-w-44">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
