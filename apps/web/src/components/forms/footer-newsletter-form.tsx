"use client";

import * as React from "react";
import { toast } from "sonner";
import { NewsletterSubscribeSchema } from "@stjohns/shared";
import { Button, Input, Label } from "@stjohns/ui";

export function FooterNewsletterForm() {
  const [email, setEmail] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = NewsletterSubscribeSchema.safeParse({ email, website });
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Enter a valid email address.";
      setError(firstIssue);
      return;
    }

    // Phase 1 demo mode (docs/13 §1): real MailerLite integration arrives in Phase 2.
    setSubmitted(true);
    setEmail("");
    toast.success("Subscribed (demo mode)", {
      description: "Newsletter sign-up is in preview mode until the parish mailing service is connected.",
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5 text-left">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="footer-newsletter-email">Newsletter</Label>
        <Input
          id="footer-newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
            if (submitted) setSubmitted(false);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "footer-newsletter-error" : "footer-newsletter-status"}
        />
      </div>

      {/* Honeypot field for spam protection (WEB-15) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="footer-newsletter-website">Leave this blank</label>
        <input
          id="footer-newsletter-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {error ? (
        <p
          id="footer-newsletter-error"
          role="alert"
          className="text-[14px] text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div aria-live="polite" id="footer-newsletter-status">
        {submitted ? (
          <p className="text-[14px] text-success">
            Thank you. Preview mode only — nothing has been saved yet.
          </p>
        ) : null}
      </div>

      <div>
        <Button type="submit" variant="default">
          Subscribe
        </Button>
      </div>
    </form>
  );
}
