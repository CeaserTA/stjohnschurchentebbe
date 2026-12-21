"use client";

import * as React from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface SermonVideoFacadeProps {
  title: string;
  thumbnail: string;
  thumbnailAlt: string;
  youtubeUrl: string;
  isChannelFallback?: boolean;
}

function extractYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      return id && id.length === 11 ? id : null;
    }
    const v = parsed.searchParams.get("v");
    if (v && v.length === 11) return v;
    const embedMatch = parsed.pathname.match(/\/embed\/([A-Za-z0-9_-]{11})/);
    return embedMatch?.[1] ?? null;
  } catch {
    return null;
  }
}

export function SermonVideoFacade({
  title,
  thumbnail,
  thumbnailAlt,
  youtubeUrl,
  isChannelFallback = false,
}: SermonVideoFacadeProps) {
  const [playing, setPlaying] = React.useState(false);
  const videoId = isChannelFallback ? null : extractYouTubeVideoId(youtubeUrl);

  if (playing && videoId) {
    return (
      <div className="overflow-hidden rounded-md border border-border bg-surface">
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full border-0"
        />
      </div>
    );
  }

  const inner = (
    <div className="relative overflow-hidden rounded-md border border-border bg-surface">
      <Image
        src={thumbnail}
        alt={thumbnailAlt}
        width={853}
        height={1280}
        priority
        sizes="(max-width: 1024px) 100vw, 620px"
        className="h-[220px] w-full object-cover object-[50%_18%] sm:h-[300px]"
      />
      {videoId ? (
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 py-2 text-[15px] font-semibold text-primary-foreground"
        >
          <Play className="size-4 fill-current" />
          <span>Play sermon</span>
        </span>
      ) : null}
    </div>
  );

  if (videoId) {
    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label={`Play sermon: ${title}`}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md cursor-pointer"
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch sermon on YouTube: ${title}`}
      className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
    >
      {inner}
    </a>
  );
}
