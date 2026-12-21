"use client";

import * as React from "react";
import { toast } from "sonner";
import { EventRegistrationSchema, isValidPhone, normalizePhone } from "@stjohns/shared";
import { Alert, AlertDescription, AlertTitle, Button, Input, Label, Textarea } from "@stjohns/ui";

interface EventRegistrationFormProps {
  eventSlug: string;
  eventTitle: string;
}

type FieldErrors = Partial<Record<"fullName" | "phone" | "email" | "notes", string>>;

export function EventRegistrationForm({
  eventSlug,
  eventTitle,
}: EventRegistrationFormProps) {
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submittedName, setSubmittedName] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const fullNameRef = React.useRef<HTMLInputElement>(null);
  const phoneRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const notesRef = React.useRef<HTMLTextAreaElement>(null);

  function handlePhoneBlur() {
    if (phone.trim() && isValidPhone(phone)) {
      setPhone(normalizePhone(phone));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const parsed = EventRegistrationSchema.safeParse({
      eventSlug,
      fullName,
      phone,
      email,
      notes,
      website,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      setSubmitting(false);

      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.notes) notesRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmittedName(parsed.data.fullName);
    setSubmitting(false);
    toast.success("Registration received (demo mode). Online event registration connects in Phase 5.");
  }

  if (submittedName) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col gap-3 rounded-md border border-border bg-surface p-6 text-left"
      >
        <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
          Registration received (demo preview)
        </h2>
        <p className="text-[15px] leading-[1.55] text-foreground">
          Thank you, {submittedName}. Your demo registration for {eventTitle} has been
          checked. Live registration storage and confirmation messages will be enabled
          when the parish backend launches in Phase 5.
        </p>
        <div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSubmittedName(null);
              setFullName("");
              setPhone("");
              setEmail("");
              setNotes("");
            }}
          >
            Register another person
          </Button>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="event-register-heading"
      className="flex flex-col gap-5 rounded-md border border-border bg-surface p-6 text-left"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="event-register-heading"
          className="font-heading text-[22px] font-semibold leading-[1.3] text-primary"
        >
          Register for this event
        </h2>
        <p className="text-[15px] leading-[1.5] text-muted-foreground">
          No account is required. Members and guests are welcome.
        </p>
      </div>

      <Alert>
        <AlertTitle>Preview mode</AlertTitle>
        <AlertDescription>
          This form validates your details in Phase 1 preview mode. Live event
          registration opens when the parish system backend is connected.
        </AlertDescription>
      </Alert>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {/* Honeypot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="event-website">Website</label>
          <input
            id="event-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="event-full-name">Full name</Label>
          <Input
            ref={fullNameRef}
            id="event-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "event-full-name-error" : undefined}
            required
          />
          {errors.fullName ? (
            <p id="event-full-name-error" className="text-[14px] text-destructive">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="event-phone">Phone number</Label>
            <Input
              ref={phoneRef}
              id="event-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0755 094626 or +256..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={handlePhoneBlur}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "event-phone-error" : undefined}
              required
            />
            {errors.phone ? (
              <p id="event-phone-error" className="text-[14px] text-destructive">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="event-email">Email (optional)</Label>
            <Input
              ref={emailRef}
              id="event-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "event-email-error" : undefined}
            />
            {errors.email ? (
              <p id="event-email-error" className="text-[14px] text-destructive">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="event-notes">Notes (optional)</Label>
          <Textarea
            ref={notesRef}
            id="event-notes"
            name="notes"
            rows={3}
            placeholder="Any note for the parish office"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? "event-notes-error" : undefined}
          />
          {errors.notes ? (
            <p id="event-notes-error" className="text-[14px] text-destructive">
              {errors.notes}
            </p>
          ) : null}
        </div>

        <div>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Checking..." : "Register for event"}
          </Button>
        </div>
      </form>
    </section>
  );
}
