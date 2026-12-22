"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publishedPosts, showBlog } from "@/content/portfolio";
import { ui } from "@/content/ui";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const copy = {
  title: "Notes from the work",
  description: "Small observations on building useful, accessible software.",
  readingMinutes: "min read",
  readPost: "Read note",
};

function formatDate(date: string) {
  try {
    return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(`${date}T00:00:00Z`));
  } catch {
    return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(`${date}T00:00:00Z`));
  }
}

export function Blog() {
  if (!showBlog) return null;

  const posts = [...publishedPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);

  return (
    <section id="blog" aria-labelledby="blog-title" className="section">
      <div className="container-page">
        <SectionHeading id="blog-title" kicker={ui.blog} title={copy.title} description={copy.description} />
        <RevealGroup className="grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <RevealItem key={post.slug} as="article" className="card group flex h-full flex-col p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-primary/40">
              {/* TODO: Phase 2 — add the published blog detail route. */}
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span aria-hidden> · </span>
                {post.readingMinutes} {copy.readingMinutes}
              </p>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{post.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-muted">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="link-underline mt-7 inline-flex items-center gap-2 text-sm font-medium text-link">
                {copy.readPost}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
