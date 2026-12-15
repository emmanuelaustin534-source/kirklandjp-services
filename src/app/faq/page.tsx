import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { coreFaqIds, faqGroupLabels, getFaqs, type FaqGroup } from "@/data/faqs";
import { contactItem, serviceItems, vehicleItems } from "@/lib/related";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about booking, airports, luggage and passengers, delays, changes, payment, child seats and corporate accounts.",
  path: "/faq",
});

export default function FaqPage() {
  const items = getFaqs(coreFaqIds);
  const groups = Array.from(new Set(items.map((item) => item.group))) as FaqGroup[];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "FAQ" }]}
        eyebrow="FAQ"
        title="Questions, answered"
        highlight={["answered"]}
        text="Everything travelers ask before they book."
        mediaId="airport-ambient"
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="faq-groups">
        <Container size="narrow">
          <h2 id="faq-groups" className="sr-only">
            All questions
          </h2>
          <div className="space-y-12">
            {groups.map((group) => (
              <Reveal key={group}>
                <h3 className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-gold-500 font-sans">
                  {faqGroupLabels[group]}
                </h3>
                <FaqAccordion items={items.filter((item) => item.group === group)} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <RelatedRow items={[...serviceItems(["airport-transfers"]), ...vehicleItems(["premium-sedan"]), contactItem]} />
      <CtaBand />
      <JsonLd data={faqJsonLd(items)} />
    </>
  );
}
