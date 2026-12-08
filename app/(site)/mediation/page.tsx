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
  title: "Mediation services in North Brisbane and Moreton Bay",
  description:
    "Mediation services for families, neighbours and businesses in North Brisbane and Moreton Bay. Half day from $350 per person plus GST. First phone chat free.",
};

export default function Mediation() {
  return (
    <>
      <PageHero
        title="Mediation services for families, neighbours and businesses"
        lead="You and someone else can't agree. I help you both talk it through and reach an agreement, without lawyers or court."
        aside={
          <PriceCard
            id="price-h"
            title="What mediation costs"
            rows={[
              { label: "First phone chat", price: "Free" },
              ...mediationPrices,
            ]}
          />
        }
      />

      <Section id="what" title="What mediation is">
        <div className="prose">
          <p>
            Mediation is a structured conversation between people who disagree,
            with me in the middle. I don&rsquo;t take sides and I don&rsquo;t
            decide who&rsquo;s right. I keep the conversation fair, make sure
            each person is heard, and help you work out an agreement you can
            both live with.
          </p>
          <p>
            It&rsquo;s confidential and it&rsquo;s voluntary. Nobody can be made
            to come, and nobody can be made to agree.
          </p>
          <p>
            It often costs less than legal action, and it runs to dates that
            suit you rather than court deadlines.
          </p>
        </div>
      </Section>

      <Section id="how" title="How mediation works" band="alt">
        <Steps />
      </Section>

      <Section id="examples" title="What it looks like">
        <Cases
          cases={[
            {
              ...examples.fence,
              link: {
                href: "/neighbourhood-disputes",
                label: "Neighbourhood and boundary disputes",
              },
            },
            {
              ...examples.family,
              link: {
                href: "/family-mediation",
                label: "How family mediation works",
              },
            },
            examples.work,
          ]}
        />
      </Section>

      <Section id="where" title="On Zoom or in person" band="pale">
        <div className="prose">
          <p>
            <strong>On Zoom:</strong> from wherever you are. This is how most
            mediation happens. Family matters nearly always are, so nobody
            shares a room.
          </p>
          <p>
            <strong>In person:</strong> North Brisbane and Moreton Bay, in a
            hired meeting room near you. Room hire is by arrangement. The cost
            depends on how long the session runs and how many rooms are needed.
          </p>
        </div>
      </Section>

      <Section id="questions" title="Common questions about mediation">
        <QuestionList faqs={faqs.mediation} />
        <Link href="/questions" className="text-link">
          All common questions
        </Link>
      </Section>

      <ContactBand />
    </>
  );
}
