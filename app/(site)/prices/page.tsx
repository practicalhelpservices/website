import type { Metadata } from "next";
import {
  CallButton,
  ContactBand,
  PageHero,
  PriceTable,
  Section,
} from "@/components/ui";
import {
  advocacyPriceNote,
  advocacyPrices,
  mediationPrices,
  site,
  tutoringPriceNote,
  tutoringPrices,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Prices for mediation, advocacy and tutoring",
  description:
    "All prices on one page. Mediation from $350 per person plus GST for a half day, advocacy $100 an hour, tutoring from $65 an hour. The first phone chat is free.",
};

export default function Prices() {
  return (
    <>
      <PageHero
        title="Prices"
        lead="The first phone chat is free. You tell me what's happening, and I tell you whether I can help and what it's likely to cost."
      >
        <div className="btn-row">
          <CallButton />
        </div>
        <p className="small">{site.hours}</p>
      </PageHero>

      <Section id="list" title="Full price list">
        <div className="grid-3">
          <PriceTable title="Mediation" rows={mediationPrices} />
          <PriceTable
            title="Advocacy"
            rows={advocacyPrices}
            note={advocacyPriceNote}
          />
          <PriceTable
            title="Tutoring"
            rows={tutoringPrices}
            note={tutoringPriceNote}
          />
        </div>
        <div className="prose small">
          <p>
            <strong>pp</strong> means per person.
          </p>
          <p>
            <strong>Room hire</strong> only applies to in-person mediation. The
            cost depends on how long the session runs and how many rooms are
            needed. Mediation on Zoom has no room cost.
          </p>
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
