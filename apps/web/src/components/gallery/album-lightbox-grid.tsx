"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryPhoto } from "@stjohns/shared";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@stjohns/ui";

interface AlbumLightboxGridProps {
  albumTitle: string;
  photos: GalleryPhoto[];
}

export function AlbumLightboxGrid({ albumTitle, photos }: AlbumLightboxGridProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const total = photos.length;

  const goPrev = React.useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + total) % total;
    });
  }, [total]);

  const goNext = React.useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % total;
    });
  }, [total]);

  React.useEffect(() => {
    if (activeIndex === null) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, goNext, goPrev]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  const useTwoColumns = photos.length <= 4;

  return (
    <>
      <div
        className={`columns-1 gap-4 sm:columns-2 ${
          useTwoColumns ? "" : "lg:columns-3"
        }`}
      >
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View photo ${index + 1} of ${total}: ${photo.alt}`}
            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-md border border-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width ?? 1080}
              height={photo.height ?? 720}
              loading={index < 3 ? "eager" : "lazy"}
              sizes={
                useTwoColumns
                  ? "(max-width: 640px) 100vw, 50vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
              className="block h-auto w-full"
            />
          </button>
        ))}
      </div>

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent className="max-w-4xl p-4 sm:p-6">
          {activePhoto && activeIndex !== null ? (
            <div className="flex flex-col gap-4">
              <DialogHeader className="pr-12">
                <DialogTitle>{activePhoto.caption || albumTitle}</DialogTitle>
                <DialogDescription className="tabular-nums">
                  Photo {activeIndex + 1} of {total}
                </DialogDescription>
              </DialogHeader>

              <div className="relative flex max-h-[65vh] min-h-[240px] w-full items-center justify-center overflow-hidden rounded-md border border-border bg-surface">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width ?? 1080}
                  height={activePhoto.height ?? 720}
                  sizes="(max-width: 768px) 92vw, 840px"
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="max-w-[55ch] text-[15px] leading-[1.5] text-foreground">
                  {activePhoto.alt}
                </p>

                {total > 1 ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={goPrev}
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="size-4" aria-hidden="true" />
                      <span>Previous</span>
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={goNext}
                      aria-label="Next photo"
                    >
                      <span>Next</span>
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
