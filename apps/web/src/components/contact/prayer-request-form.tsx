"use client";

import * as React from "react";
import { toast } from "sonner";
import { PrayerRequestSchema } from "@stjohns/shared";
import { Button, Checkbox, Input, Label, Textarea } from "@stjohns/ui";

type FieldErrors = Partial<Record<"name" | "request", string>>;

export function PrayerRequestForm() {
  const [name, setName] = React.useState("");
  const [request, setRequest] = React.useState("");
  const [isPrivate, setIsPrivate] = React.useState(false);
  const [website, setWebsite] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [submitted, setSubmitted] = React.useState(false);

  const nameRef = React.useRef<HTMLInputElement>(null);
  const requestRef = React.useRef<HTMLTextAreaElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = PrayerRequestSchema.safeParse({
      name,
      request,
      isPrivate,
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
      else if (nextErrors.request) requestRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
    toast.success("Prayer request checked (preview mode).");
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col gap-3 rounded-md border border-border bg-background p-5 text-left"
      >
        <h3 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary">
          Prayer request received (preview mode)
        </h3>
        <p className="text-[15px] leading-[1.55] text-foreground text-pretty">
          Thank you for sharing your prayer request.
          {isPrivate
            ? " You marked this request as private for our clergy and pastoral team."
            : ""}{" "}
          Online prayer inbox delivery connects in Phase 2; if you would like a pastor
          to pray with you today, please call the Parish Office.
        </p>
        <div>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setRequest("");
              setIsPrivate(false);
            }}
          >
            Send another prayer request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="prayer-website">Website</label>
        <input
          id="prayer-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="prayer-name">Name (optional)</Label>
        <Input
          ref={nameRef}
          id="prayer-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "prayer-name-error" : undefined}
        />
        {errors.name ? (
          <p id="prayer-name-error" className="text-[14px] text-destructive">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="prayer-request">Request</Label>
        <Textarea
          ref={requestRef}
          id="prayer-request"
          name="request"
          rows={5}
          placeholder="Share what we can pray for"
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          aria-invalid={Boolean(errors.request)}
          aria-describedby={errors.request ? "prayer-request-error" : undefined}
          required
        />
        {errors.request ? (
          <p id="prayer-request-error" className="text-[14px] text-destructive">
            {errors.request}
          </p>
        ) : null}
      </div>

      <div className="flex items-start gap-3 pt-1">
        <Checkbox
          id="prayer-private"
          checked={isPrivate}
          onCheckedChange={(checked) => setIsPrivate(checked === true)}
          className="mt-0.5"
        />
        <div className="flex flex-col gap-0.5">
          <Label htmlFor="prayer-private" className="cursor-pointer font-normal">
            Keep private
          </Label>
          <p className="text-[13px] leading-[1.45] text-muted-foreground">
            Private requests are seen only by clergy and authorised pastoral leaders,
            and are never published.
          </p>
        </div>
      </div>

      <div>
        <Button type="submit" variant="secondary">
          Send prayer request
        </Button>
      </div>
    </form>
  );
}
