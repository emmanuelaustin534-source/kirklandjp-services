import Link from "next/link";
import { Mail, Compass, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { airports } from "@/data/airports";
import { fleet } from "@/data/fleet";
import { legalLinks, quickLinks } from "@/data/nav";
import { services } from "@/data/services";
import { site } from "@/data/site";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-gold-500">
        {title}
      </h2>
      <ul className="mt-5 space-y-3 text-sm text-muted">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-underline transition-colors hover:text-gold-300">
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative border-t border-line bg-rich pb-10 pt-16 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="full" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
            <p className="mt-4 flex items-start gap-2 text-sm text-muted">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              {site.serviceArea}
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={site.phone.href}
                  className="inline-flex items-center gap-2 text-ivory transition-colors hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 text-gold-500" aria-hidden="true" />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-ivory transition-colors hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 text-gold-500" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kirkland JP Limo Services on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-gold-500 hover:text-gold-300"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kirkland JP Limo Services on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-gold-500 hover:text-gold-300"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <FooterColumn title="Quick Links">
              {quickLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <div className="space-y-10">
              <FooterColumn title="Services">
                {services.map((service) => (
                  <FooterLink key={service.slug} href={`/services/${service.slug}`}>
                    {service.title}
                  </FooterLink>
                ))}
              </FooterColumn>
              <FooterColumn title="Fleet">
                {fleet.map((vehicle) => (
                  <FooterLink key={vehicle.slug} href={`/fleet/${vehicle.slug}`}>
                    {vehicle.name}
                  </FooterLink>
                ))}
              </FooterColumn>
            </div>

            <div className="col-span-2">
              <FooterColumn title="Airports We Serve">
                {airports.map((airport) => (
                  <FooterLink key={airport.slug} href={`/airports/${airport.slug}`}>
                    {airport.name} ({airport.code})
                  </FooterLink>
                ))}
              </FooterColumn>
            </div>
          </div>
        </div>

        <div className="hairline mt-14" aria-hidden="true" />

        <div className="mt-6 flex flex-col gap-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-6">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline transition-colors hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
