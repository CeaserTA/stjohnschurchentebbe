import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate } from "@stjohns/shared";
import { getPostBySlug, getPosts, getSettings } from "@/lib/content";
import { JsonLd } from "@/components/seo/json-ld";

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: NewsArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Article not found" };
  }
  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: post.image ? [{ url: post.image, alt: post.imageAlt ?? post.title }] : undefined,
    },
  };
}

function renderMarkdownBlocks(markdown: string) {
  const blocks = markdown
    .split(/\r?\n\r?\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, idx) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={idx}
          className="pt-2 font-heading text-[22px] font-semibold leading-[1.3] text-primary"
        >
          {block.slice(3)}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3
          key={idx}
          className="pt-1 font-heading text-[19px] font-semibold leading-[1.35] text-primary"
        >
          {block.slice(4)}
        </h3>
      );
    }
    if (block.startsWith("- ")) {
      const items = block
        .split(/\r?\n/)
        .map((line) => line.replace(/^-\s+/, "").trim())
        .filter(Boolean);
      return (
        <ul
          key={idx}
          className="flex list-disc flex-col gap-1.5 pl-5 text-[17px] leading-[1.6] text-foreground"
        >
          {items.map((item, itemIdx) => (
            <li key={itemIdx}>{item}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="text-[17px] leading-[1.65] text-foreground text-pretty">
        {block}
      </p>
    );
  });
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPostBySlug(slug), getSettings()]);
  if (!post) {
    notFound();
  }

  const siteUrl = process.env.WEB_URL || "https://stjohnschurchentebbe.com";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          datePublished: post.date,
          author: {
            "@type": "Person",
            name: post.author,
          },
          publisher: {
            "@type": "Organization",
            name: settings.churchName,
          },
          image: post.image ? `${siteUrl}${post.image}` : undefined,
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        }}
      />

      <div className="mx-auto w-full max-w-[1120px] px-4 py-6 md:px-8 md:py-12">
        <div className="flex max-w-[720px] flex-col gap-8 text-left">
          <div>
            <Link
              href="/blog"
              className="inline-flex min-h-11 w-fit items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
              <span>All news</span>
            </Link>
          </div>

          <article className="flex flex-col gap-8">
            <header className="flex flex-col gap-2">
              <h1 className="font-heading text-[28px] font-semibold leading-[1.2] text-primary text-balance lg:text-[36px]">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] text-muted-foreground">
                <span>{post.author}</span>
                <time dateTime={post.date} className="text-[14px] font-semibold tabular-nums">
                  {formatDate(post.date)}
                </time>
              </div>
            </header>

            {post.image ? (
              <div className="overflow-hidden rounded-md border border-border bg-surface">
                <Image
                  src={post.image}
                  alt={post.imageAlt ?? post.title}
                  width={1080}
                  height={720}
                  priority
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="h-[220px] w-full object-cover object-top sm:h-[340px]"
                />
              </div>
            ) : null}

            <div className="flex max-w-[65ch] flex-col gap-5">
              {renderMarkdownBlocks(post.body)}
            </div>

            <div className="border-t border-border pt-6">
              <Link
                href="/announcements"
                className="inline-flex min-h-11 items-center text-[15px] font-semibold text-primary underline underline-offset-4 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              >
                See current parish announcements
              </Link>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
