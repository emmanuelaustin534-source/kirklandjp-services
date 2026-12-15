import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseUs, whyChooseUsExtra } from "@/data/highlights";

/** Six points. The first three are the client's claims. The rest are suggested (OWNER_TO_CONFIRM). */
export function WhyChooseUs() {
  return (
    <Section tone="rich" glow="top" labelledBy="why-heading">
      <Container>
        <SectionHeading
          id="why-heading"
          eyebrow="Why Kirkland JP"
          title="Why choose us"
          highlight="us"
          text="Licensed vehicles. Professional drivers. Premium service."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((point, index) => (
            <Reveal
              as="li"
              key={point.title}
              delay={(index % 3) * 0.08}
              className="group rounded-2xl border border-line bg-charcoal p-7 transition-colors duration-500 hover:border-gold-500/40 hover:bg-raised"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 text-gold-300">
                <Icon name={point.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-6 text-2xl">{point.title}</h3>
              <p className="mt-2 text-muted">{point.text}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-8 flex items-center gap-3 text-sm text-muted">
          <Icon name={whyChooseUsExtra.icon} className="h-5 w-5 text-gold-500" />
          <span>
            <span className="text-ivory">{whyChooseUsExtra.title}.</span> {whyChooseUsExtra.text}
          </span>
        </Reveal>
      </Container>
    </Section>
  );
}
