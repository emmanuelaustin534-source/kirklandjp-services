import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaSlot } from "@/components/media/MediaSlot";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { posts } from "@/data/posts";
import { site } from "@/data/site";
import { airportItems, faqItem, serviceItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog: Travel Tips and Guides",
  description: "Simple guides for airport transfers, corporate travel and event transportation in California.",
  path: "/blog",
});

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPage() {
  if (!site.features.blog) notFound();

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Blog" }]}
        eyebrow="Blog"
        title="Travel tips and guides"
        highlight={["guides"]}
        text="Simple, useful notes for planning your next ride."
        mediaId="airport-ambient"
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="posts-heading">
        <Container>
          <h2 id="posts-heading" className="sr-only">
            Articles
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {posts.map((post, index) => (
              <Reveal as="li" key={post.slug} delay={(index % 2) * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  data-cursor="Read"
                  className="group block overflow-hidden rounded-2xl border border-line bg-charcoal transition-colors hover:border-gold-500/40"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[1800ms] ease-out group-hover:scale-[1.05]">
                      <MediaSlot id={post.mediaId} overlay="soft" className="h-full w-full" sizes="(min-width: 768px) 50vw, 100vw" />
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="text-xs uppercase tracking-[0.25em] text-gold-500">
                      {formatDate(post.date)} · {post.readingTime}
                    </p>
                    <h3 className="mt-3 text-3xl">{post.title}</h3>
                    <p className="mt-3 text-muted">{post.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold-300">
                      Read article
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
      <RelatedRow items={[...serviceItems(["airport-transfers"]), ...airportItems(["lax"]), faqItem]} />
      <CtaBand />
    </>
  );
}
