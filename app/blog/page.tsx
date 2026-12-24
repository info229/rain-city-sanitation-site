import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Junk Removal Tips & Pricing Guides | Rain City Sanitation",
  description:
    "Junk removal tips and pricing guides for Seattle and the Eastside: what it costs, what we take and how to get a fast quote. Text a photo for a price today.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Junk removal tips and pricing guides for Seattle and the Eastside"
        copy="Short articles on what junk removal costs, what changes the price, what we take and how to get a quote fast."
      />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Articles"
            title="Articles"
            copy="Answers to the questions people ask before they text, call or book a pickup."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {blogPosts.map((post) => (
              <article key={post.slug} className="surface-card p-7">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
                  <span>{post.category}</span>
                  <span className="text-muted">{post.readTime}</span>
                  <span className="text-muted">{post.publishedOn}</span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-ink">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{post.excerpt}</p>
                <div className="mt-6">
                  <Link href={`/blog/${post.slug}`} className="cta-secondary">
                    Read the article<span className="sr-only">: {post.title}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
