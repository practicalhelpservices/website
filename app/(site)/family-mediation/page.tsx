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
  title: "Family mediation in North Brisbane and Moreton Bay",
  description:
    "Family mediation on Zoom for separated parents in North Brisbane and Moreton Bay. Holidays, handovers and school costs. $100 intake each, then $350 per person plus GST for a half day.",
};

export default function FamilyMediation() {
  return (
    <>
      <PageHero
        title="Family mediation in North Brisbane and Moreton Bay"
        lead="You've separated and need a plan for the kids. We do it on Zoom, so you don't have to be in the same room as each other."
        aside={
          <PriceCard
            id="price-h"
            title="What family mediation costs"
            rows={[
              { label: "First phone chat", price: "Free" },
              ...mediationPrices.slice(0, 3),
            ]}
            link={{ href: "/prices", label: "Full price list" }}
          />
        }
      />

      <Section id="what" title="What gets sorted out">
        <div className="prose">
          <p>
            Family and children&rsquo;s matters are the biggest part of my
            mediation work. Most of it is the practical detail that causes the
            arguments:
          </p>
          <ul>
            <li>School holidays and birthdays</li>
            <li>Handovers</li>
            <li>Who pays for school costs, sport and camps</li>
          </ul>
          <p>
            I don&rsquo;t take sides and I don&rsquo;t decide for you. I keep
            the conversation about the kids, and I make sure each of you is
            heard.
          </p>
          <p className="placeholder">
            [TO CONFIRM WITH AMANDA BEFORE PUBLISHING: whether she is a
            registered Family Dispute Resolution Practitioner. Only a registered
            practitioner can issue a section 60I certificate, which parents
            usually need before applying to the court about children. This page
            must say plainly which applies.]
          </p>
        </div>
      </Section>

      <Section id="example" title="What it looks like" band="alt">
        <Cases cases={[examples.family]} />
      </Section>

      <Section id="how" title="How family mediation works">
        <Steps />
      </Section>

      <Section id="questions" title="Common questions" band="pale">
        <QuestionList faqs={[faqs.mediation[1], faqs.mediation[3], faqs.general[4]]} />
        <Link href="/mediation" className="text-link">
          More about mediation
        </Link>
      </Section>

      <ContactBand />
    </>
  );
}
