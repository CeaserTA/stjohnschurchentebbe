import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getGalleryAlbumBySlug, getGalleryAlbums } from "@/lib/content";
import { AlbumLightboxGrid } from "@/components/gallery/album-lightbox-grid";

interface GalleryAlbumPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const albums = await getGalleryAlbums();
  return albums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({
  params,
}: GalleryAlbumPageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = await getGalleryAlbumBySlug(slug);
  if (!album) {
    return { title: "Album not found" };
  }
  return {
    title: album.title,
    description: album.description,
    alternates: {
      canonical: `/gallery/${album.slug}`,
    },
    openGraph: {
      title: album.title,
      description: album.description,
      images: [{ url: album.coverImage, alt: album.coverAlt }],
    },
  };
}

export default async function GalleryAlbumPage({
  params,
}: GalleryAlbumPageProps) {
  const { slug } = await params;
  const album = await getGalleryAlbumBySlug(slug);

  if (!album) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
      <div className="flex flex-col gap-8 text-left">
        <div>
          <Link
            href="/gallery"
            className="inline-flex min-h-11 w-fit items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
          >
            <ArrowLeft className="size-[18px]" aria-hidden="true" />
            <span>All albums</span>
          </Link>
        </div>

        <header className="flex max-w-[680px] flex-col gap-2">
          <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
            {album.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 text-[14px] text-muted-foreground">
            <span>{album.dateLabel}</span>
            <span className="tabular-nums">
              {album.photos.length}{" "}
              {album.photos.length === 1 ? "photo" : "photos"}
            </span>
          </div>
          <p className="pt-1 text-[17px] leading-[1.6] text-foreground text-pretty">
            {album.description}
          </p>
        </header>

        <AlbumLightboxGrid albumTitle={album.title} photos={album.photos} />
      </div>
    </div>
  );
}
