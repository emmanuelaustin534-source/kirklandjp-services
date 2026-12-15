import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";
import { faqJsonLd } from "@/lib/seo";

interface FaqSectionProps {
  items: Faq[];
  title?: string;
  highlight?: string;
  eyebrow?: string;
  text?: string;
  /** Show the "See all questions" link (home page preview). */
  showAllLink?: boolean;
  tone?: "ink" | "rich";
}

/** FAQ block with FAQPage structured data. */
export function FaqSection({
  items,
  title = "Questions, answered",
  highlight = "answered",
  eyebrow = "FAQ",
  text,
  showAllLink = false,
  tone = "ink",
}: FaqSectionProps) {
  return (
    <Section tone={tone} labelledBy="faq-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow={eyebrow} title={title} highlight={highlight} text={text} />
            {showAllLink && (
              <Reveal delay={0.2} className="mt-8">
                <Link href="/faq" className="link-underline text-sm font-medium tracking-wide text-gold-300">
                  See all questions
                </Link>
              </Reveal>
            )}
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <FaqAccordion items={items} />
            </Reveal>
          </div>
        </div>
      </Container>
      <JsonLd data={faqJsonLd(items)} />
    </Section>
  );
}
