import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Empty, EmptyDescription, EmptyTitle } from "@stjohns/ui";
import { getGalleryAlbums } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo albums from Sunday worship, fellowship, and parish events at St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/gallery",
  },
};

export default async function GalleryPage() {
  const albums = await getGalleryAlbums();

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <div className="flex flex-col gap-10 text-left">
        <header className="flex max-w-[680px] flex-col gap-2">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            Gallery
          </h1>
          <p className="text-[17px] leading-[1.6] text-muted-foreground text-pretty">
            Photographs from Sunday worship, parish gatherings, and community life at
            St. John&apos;s Parish Church, Entebbe.
          </p>
        </header>

        {albums.length === 0 ? (
          <Empty className="max-w-[680px]">
            <EmptyTitle>No photo albums are published yet</EmptyTitle>
            <EmptyDescription>
              Parish photo albums will appear here once shared by the communications
              team.
            </EmptyDescription>
          </Empty>
        ) : (
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album, idx) => (
              <li key={album.slug}>
                <Link
                  href={`/gallery/${album.slug}`}
                  className="group flex flex-col gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-surface">
                    <Image
                      src={album.coverImage}
                      alt={album.coverAlt}
                      width={800}
                      height={600}
                      priority={idx < 3}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-primary group-hover:underline underline-offset-4">
                      {album.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-4 text-[14px] text-muted-foreground">
                      <span>{album.dateLabel}</span>
                      <span className="tabular-nums">
                        {album.photos.length}{" "}
                        {album.photos.length === 1 ? "photo" : "photos"}
                      </span>
                    </div>
                    <p className="pt-1 text-[15px] leading-[1.5] text-foreground text-pretty">
                      {album.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
