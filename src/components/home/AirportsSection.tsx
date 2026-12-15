import { AirportGrid } from "@/components/cards/AirportGrid";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { airportsHeading } from "@/data/airports";

export function AirportsSection() {
  return (
    <Section tone="rich" glow="center" labelledBy="airports-heading">
      <Container>
        <SectionHeading
          id="airports-heading"
          eyebrow="Airports"
          title={airportsHeading.title}
          highlight="Serve"
          text={airportsHeading.text}
        />
        <div className="mt-14">
          <AirportGrid />
        </div>
      </Container>
    </Section>
  );
}
