import { Mail, Compass, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";
import { bookItem, faqItem, serviceItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: site.contactIntro.text,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title={site.contactIntro.headline}
        highlight={["touch!"]}
        text={site.contactIntro.text}
        mediaId="gallery-10"
      />
      <Section tone="ink" glow="top" labelledBy="contact-heading">
        <Container>
          <h2 id="contact-heading" className="sr-only">
            Contact form and details
          </h2>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal className="rounded-3xl border border-line bg-charcoal/70 p-6 sm:p-10">
              <ContactForm />
            </Reveal>
            <Reveal delay={0.1} className="space-y-8">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold-500">Phone</p>
                    <a
                      href={site.phone.href}
                      className="link-underline mt-1 inline-block text-xl text-ivory"
                    >
                      {site.phone.display}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold-500">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline mt-1 inline-block break-all text-xl text-ivory"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Compass className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold-500">
                      Service area
                    </p>
                    <p className="mt-1 text-muted">{site.serviceArea}</p>
                  </div>
                </li>
              </ul>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gold-500">Follow us</p>
                <div className="mt-4 flex gap-3">
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kirkland JP Limo Services on Facebook (opens in a new tab)"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition hover:border-gold-500 hover:text-gold-300"
                  >
                    <FacebookIcon className="h-5 w-5" />
                  </a>
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kirkland JP Limo Services on Instagram (opens in a new tab)"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition hover:border-gold-500 hover:text-gold-300"
                  >
                    <InstagramIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
      <RelatedRow items={[bookItem, faqItem, ...serviceItems(["airport-transfers"])]} />
      <CtaBand />
    </>
  );
}
