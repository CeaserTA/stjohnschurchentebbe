import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@stjohns/shared";
import { Empty, EmptyDescription, EmptyTitle, Separator } from "@stjohns/ui";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "News",
  description:
    "News, parish stories, and updates from St. John's Parish Church, Entebbe.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function NewsPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-6 md:px-8 md:py-12 lg:gap-12">
      <section className="flex flex-col gap-2 text-left">
        <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary lg:text-[36px]">
          News
        </h1>
      </section>

      {featured ? (
        <>
          <article className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {featured.image ? (
              <Link
                href={`/blog/${featured.slug}`}
                className="block overflow-hidden rounded-md border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:col-span-7"
              >
                <Image
                  src={featured.image}
                  alt={featured.imageAlt ?? featured.title}
                  width={1080}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="h-[220px] w-full object-cover object-top sm:h-[300px]"
                />
              </Link>
            ) : null}

            <div
              className={
                featured.image
                  ? "flex flex-col items-start gap-2.5 text-left lg:col-span-5"
                  : "flex max-w-[720px] flex-col items-start gap-2.5 text-left lg:col-span-12"
              }
            >
              <h2 className="font-heading text-[22px] font-semibold leading-[1.25] text-primary text-balance lg:text-[24px]">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="text-[13px] font-semibold leading-[1.3] text-muted-foreground tabular-nums">
                {formatDate(featured.date)}, {featured.author}
              </p>
              <p className="text-[15px] leading-[1.6] text-foreground lg:text-[17px]">
                {featured.summary}
              </p>
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              >
                Read article
              </Link>
            </div>
          </article>

          {rest.length > 0 ? (
            <>
              <Separator />
              <ul className="divide-y divide-border border-y border-border">
                {rest.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center gap-4 px-1 py-5 text-left transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:gap-6 sm:px-2"
                    >
                      {post.image ? (
                        <div className="h-[72px] w-[108px] shrink-0 overflow-hidden rounded-sm border border-border bg-surface sm:h-[80px] sm:w-[120px]">
                          <Image
                            src={post.image}
                            alt={post.imageAlt ?? post.title}
                            width={240}
                            height={160}
                            sizes="120px"
                            className="size-full object-cover object-top"
                          />
                        </div>
                      ) : null}
                      <div className="flex min-w-0 flex-col gap-1">
                        <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-primary sm:text-[20px]">
                          {post.title}
                        </h3>
                        <span className="text-[13px] font-semibold leading-[1.3] text-muted-foreground tabular-nums">
                          {formatDate(post.date)}, {post.author}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <Separator />
              <p className="text-left text-[15px] leading-[1.6] text-muted-foreground">
                Looking for current weekly notices?{" "}
                <Link
                  href="/announcements"
                  className="font-semibold text-primary underline underline-offset-4 hover:text-primary-dark"
                >
                  See announcements.
                </Link>
              </p>
            </>
          )}
        </>
      ) : (
        <Empty>
          <EmptyTitle>No articles published yet</EmptyTitle>
          <EmptyDescription>
            Check back soon, or{" "}
            <Link
              href="/announcements"
              className="font-semibold text-primary underline underline-offset-4"
            >
              see current parish announcements.
            </Link>
          </EmptyDescription>
        </Empty>
      )}
    </div>
  );
}
