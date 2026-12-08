import type { Metadata } from "next";
import Link from "next/link";
import {
  Cases,
  ContactBand,
  PageHero,
  PriceCard,
  QuestionList,
  Section,
  Steps,
} from "@/components/ui";
import { examples, faqs, mediationPrices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Neighbourhood disputes and boundary disputes: mediation",
  description:
    "Mediation for neighbourhood disputes and boundary disputes in North Brisbane and Moreton Bay: fences, trees, boundaries and noise. $100 intake each, then $350 per person plus GST for a half day.",
};

export default function NeighbourhoodDisputes() {
  return (
    <>
      <PageHero
        title="Mediation for neighbourhood disputes and boundary disputes"
        lead="Fences, trees, boundaries, noise. We usually meet for a half day on Zoom, and work towards an agreement you can both sign."
        aside={
          <PriceCard
            id="price-h"
            title="What it costs"
            rows={[
              { label: "First phone chat", price: "Free" },
              ...mediationPrices.slice(0, 3),
            ]}
            link={{ href: "/prices", label: "Full price list" }}
          />
        }
      />

      <Section id="why" title="Why mediation, and not court">
        <div className="prose">
          <p>
            With a neighbour, court can cost more than the thing you&rsquo;re
            arguing about. And when it&rsquo;s over, you still live next door to
            each other.
          </p>
          <p>
            In mediation you each say your piece without being talked over. I
            don&rsquo;t take sides and I don&rsquo;t decide who&rsquo;s right.
            You work out the answer between you, and it gets written down.
          </p>
          <p>
            If a solicitor has told you to try mediation first, this is what
            they mean.
          </p>
        </div>
      </Section>

      <Section id="example" title="What it looks like" band="alt">
        <Cases cases={[examples.fence]} />
      </Section>

      <Section id="how" title="How it works">
        <Steps />
      </Section>

      <Section id="questions" title="Common questions" band="pale">
        <QuestionList faqs={[faqs.mediation[1], faqs.mediation[2], faqs.mediation[3]]} />
        <Link href="/mediation" className="text-link">
          More about mediation
        </Link>
      </Section>

      <ContactBand />
    </>
  );
}
