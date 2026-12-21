"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "rounded-md border border-border bg-background text-foreground shadow-md font-body text-[15px]",
          description: "text-muted-foreground text-[14px]",
          actionButton: "bg-primary text-primary-foreground rounded-md font-semibold",
          cancelButton: "bg-surface text-foreground rounded-md",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
