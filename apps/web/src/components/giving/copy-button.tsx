"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@stjohns/ui";

interface CopyButtonProps {
  value: string;
  description: string;
}

export function CopyButton({ value, description }: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok && typeof document !== "undefined") {
      try {
        const el = document.createElement("textarea");
        el.value = value;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        ok = document.execCommand("copy");
        document.body.removeChild(el);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      toast.success(`Copied ${description}: ${value}`);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } else {
      toast.error(`Could not copy automatically. Please copy ${value} manually.`);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        onClick={handleCopy}
        aria-label={`Copy ${description} (${value})`}
        className="shrink-0"
      >
        {copied ? (
          <>
            <Check className="size-4" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="size-4" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${description} ${value} copied to clipboard.` : ""}
      </span>
    </>
  );
}
