"use client";

import { useState } from "react";
import { IconSend } from "@/components/ui/icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
  };

  if (status === "done") {
    return (
      <p className="animate-fade-in border-b border-leaf pb-3 text-body text-ink-soft">
        Thank you — you are on the list. A quiet letter, four times a year.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="group">
      <label htmlFor="newsletter-email" className="mb-4 block font-sans text-label uppercase font-semibold text-ink-soft">
        Newsletter
      </label>
      <div className="flex items-center gap-3 border-b border-leaf/60 pb-3 transition-colors focus-within:border-moss">
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Your email address"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="w-full bg-transparent font-sans text-body text-ink placeholder:text-stone focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="shrink-0 text-moss transition-all duration-300 hover:translate-x-1 hover:text-forest"
        >
          <IconSend className="size-5" />
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="mt-2 text-caption uppercase text-clay">
          Please enter a valid email address
        </p>
      )}
    </form>
  );
}
