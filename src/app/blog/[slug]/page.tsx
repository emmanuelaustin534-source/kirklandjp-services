import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getPost, posts } from "@/data/posts";
import { site } from "@/data/site";
import { airportItems, serviceItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || !site.features.blog) return {};
  return buildMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || !site.features.blog) notFound();

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        eyebrow={post.readingTime}
        title={post.title}
        highlight={[post.title.split(" ").slice(-1)[0] ?? ""]}
        text={post.excerpt}
        mediaId={post.mediaId}
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="article-body">
        <Container size="narrow">
          <article>
            <h2 id="article-body" className="sr-only">
              Article
            </h2>
            {post.sections.map((section, index) => (
              <div key={`${section.heading ?? "intro"}-${index}`} className="mb-10">
                {section.heading && <h3 className="mb-4 text-3xl sm:text-4xl">{section.heading}</h3>}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mb-4 text-lg leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
            <ul className="mt-12 flex flex-wrap gap-4 border-t border-line pt-8 text-sm">
              {post.related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline text-gold-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </Section>
      <RelatedRow items={[...serviceItems(["airport-transfers"]), ...airportItems(["lax"])]} />
      <CtaBand />
    </>
  );
}
