import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { aboutItem, contactItem, faqItem } from "@/lib/related";

interface LegalPageProps {
  title: string;
  crumb: string;
  updated: string;
  /** Show the "general template" notice. Turn off for text written by the owner. */
  showNotice?: boolean;
  children: ReactNode;
}

/** Shared layout for Privacy and Terms. The client must review the text before launch. */
export function LegalPage({ title, crumb, updated, showNotice = true, children }: LegalPageProps) {
  return (
    <>
      <Section tone="ink" className="!pt-36" labelledBy="legal-title">
        <Container size="narrow">
          <Breadcrumbs items={[{ label: crumb }]} className="mb-8" />
          <h1 id="legal-title" className="text-5xl sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>
          {showNotice && (
            <p className="mt-6 rounded-xl border border-gold-500/30 bg-charcoal p-4 text-sm text-gold-200">
              {/* OWNER_TO_CONFIRM: generic template. */}
              Template notice: this is a general template. The business owner must review it, and
              have it checked by a qualified professional, before launch.
            </p>
          )}
          <div className="mt-10 space-y-6 text-muted [&_h2]:mt-10 [&_h2]:text-3xl [&_h2]:text-ivory [&_li]:ml-5 [&_li]:list-disc [&_a]:text-gold-300 [&_a]:underline">
            {children}
          </div>
        </Container>
      </Section>
      <RelatedRow items={[aboutItem, faqItem, contactItem]} />
      <CtaBand />
    </>
  );
}
