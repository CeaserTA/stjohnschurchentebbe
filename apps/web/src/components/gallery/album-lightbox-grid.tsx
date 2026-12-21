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

  const useTwoColumnGrid = photos.length <= 4;

  return (
    <>
      <div
        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
          useTwoColumnGrid ? "" : "lg:grid-cols-3"
        }`}
      >
        {photos.map((photo, index) => {
          const isFeature = index === 0 && photos.length >= 6;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View photo ${index + 1} of ${total}: ${photo.alt}`}
              className={`group relative overflow-hidden rounded-md border border-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer ${
                isFeature
                  ? "aspect-[4/3] sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[420px]"
                  : "aspect-[4/3]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading={index < 3 ? "eager" : "lazy"}
                sizes={
                  isFeature
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                    : useTwoColumnGrid
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                }
                className="object-cover object-top"
              />
            </button>
          );
        })}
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
                  width={1280}
                  height={960}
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
