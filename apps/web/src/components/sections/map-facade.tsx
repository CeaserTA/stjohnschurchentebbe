"use client";

import * as React from "react";
import { MapPin } from "lucide-react";
import { Button } from "@stjohns/ui";

interface MapFacadeProps {
  embedUrl: string;
  churchName: string;
  address: string;
}

export function MapFacade({ embedUrl, churchName, address }: MapFacadeProps) {
  const [loaded, setLoaded] = React.useState(false);

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-md border border-border bg-surface">
        <iframe
          title={`Map showing ${churchName}`}
          src={embedUrl}
          width={800}
          height={280}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[220px] w-full border-0 sm:h-[260px]"
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-[190px] flex-col items-start justify-center gap-3 rounded-md border border-border bg-surface p-6 text-left sm:min-h-[220px]">
      <div className="flex items-start gap-2.5">
        <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="flex flex-col gap-0.5">
          <p className="font-heading text-[18px] font-semibold leading-[1.35] text-primary">
            {churchName}
          </p>
          <p className="text-[15px] leading-[1.5] text-muted-foreground">{address}</p>
        </div>
      </div>
      <Button type="button" variant="secondary" onClick={() => setLoaded(true)}>
        Load interactive map
      </Button>
    </div>
  );
}
