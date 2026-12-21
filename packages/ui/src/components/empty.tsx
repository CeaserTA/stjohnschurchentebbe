import * as React from "react";
import { cn } from "../lib/utils";

function Empty({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex flex-col gap-2 rounded-md border border-border bg-surface p-5 text-left",
        className,
      )}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      data-slot="empty-title"
      className={cn("font-heading text-[18px] font-semibold leading-[1.35] text-primary", className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="empty-description"
      className={cn("text-[15px] leading-[1.5] text-muted-foreground", className)}
      {...props}
    />
  );
}

export { Empty, EmptyTitle, EmptyDescription };
