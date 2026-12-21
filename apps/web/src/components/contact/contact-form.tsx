"use client";

import * as React from "react";
import { toast } from "sonner";
import { ContactFormSchema, isValidPhone, normalizePhone } from "@stjohns/shared";
import { Button, Input, Label, Textarea } from "@stjohns/ui";

type FieldErrors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

interface ContactFormProps {
  officeEmail: string;
}

export function ContactForm({ officeEmail }: ContactFormProps) {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitted, setSubmitted] = React.useState(false);

  const nameRef = React.useRef<HTMLInputElement>(null);
  const phoneRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const messageRef = React.useRef<HTMLTextAreaElement>(null);

  function handlePhoneBlur() {
    if (phone.trim() && isValidPhone(phone)) {
      setPhone(normalizePhone(phone));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = ContactFormSchema.safeParse({
      name,
      phone,
      email,
      message,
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

      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
    toast.success("Message checked (preview mode). Online office delivery connects in Phase 2.");
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col gap-3 rounded-md border border-border bg-surface p-6 text-left"
      >
        <h3 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
          Message checked (preview mode)
        </h3>
        <p className="text-[15px] leading-[1.55] text-foreground text-pretty">
          Thank you, {name.trim() || "friend"}. This site is currently in Phase 1
          website preview, so online messages are not yet sent to the Parish Office.
          For a direct reply today, please email{" "}
          <a
            href={`mailto:${officeEmail}`}
            className="font-semibold text-primary underline underline-offset-4"
          >
            {officeEmail}
          </a>{" "}
          or call one of the parish numbers above.
        </p>
        <div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setEmail("");
              setMessage("");
            }}
          >
            Write another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-name">Name</Label>
        <Input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          required
        />
        {errors.name ? (
          <p id="contact-name-error" className="text-[14px] text-destructive">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-phone">Phone</Label>
          <Input
            ref={phoneRef}
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0755 094626 or +256..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={handlePhoneBlur}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            required
          />
          {errors.phone ? (
            <p id="contact-phone-error" className="text-[14px] text-destructive">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            required
          />
          {errors.email ? (
            <p id="contact-email-error" className="text-[14px] text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          placeholder="How can we help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          required
        />
        {errors.message ? (
          <p id="contact-message-error" className="text-[14px] text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      <p className="text-[13px] leading-[1.45] text-muted-foreground">
        Preview mode: live delivery to the Parish Office inbox connects in Phase 2.
      </p>

      <div>
        <Button type="submit">Send message</Button>
      </div>
    </form>
  );
}
