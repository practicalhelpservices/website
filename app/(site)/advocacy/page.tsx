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
import {
  advocacyPriceNote,
  advocacyPrices,
  examples,
  faqs,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Advocacy for aged care, the NDIS and school",
  description:
    "Independent advocacy in North Brisbane and Moreton Bay for people dealing with My Aged Care, NDIS providers or their child's school. $100 an hour, wherever you are. First phone chat free.",
};

const steps = [
  {
    title: "A free phone chat",
    text: "You tell me what's happening. I tell you whether I can help and what it's likely to cost.",
  },
  {
    title: "I find out what you want",
    text: "Not what the provider wants, and not what I think is best. What you want to happen.",
  },
  {
    title: "I speak up with you",
    text: "I make the calls with you, put things in writing, and come to the meetings.",
  },
  {
    title: "I keep track",
    text: "I keep a record of what's been said and what's been promised, so nothing starts from scratch.",
  },
];

export default function Advocacy() {
  return (
    <>
      <PageHero
        title="Advocacy for aged care, the NDIS and school"
        lead="You're dealing with a system that isn't listening. I come in on your side, to meetings, on calls and in writing."
        aside={
          <PriceCard
            id="price-h"
            title="What advocacy costs"
            rows={[
              { label: "First phone chat", price: "Free" },
              ...advocacyPrices,
            ]}
            note={advocacyPriceNote}
          />
        }
      />

      <Section id="examples" title="What it looks like">
        <Cases cases={[examples.agedCare, examples.school, examples.ndis]} />
      </Section>

      <Section id="how" title="How advocacy works" band="alt">
        <Steps steps={steps} />
      </Section>

      <Section id="side" title="On your side, and honest with you">
        <div className="prose">
          <p>
            I work for you, not for a provider, a school or a government agency.
          </p>
          <p>
            Being on your side includes telling you the truth. If something
            you&rsquo;re asking for goes further than what&rsquo;s reasonable,
            I&rsquo;ll say so before the meeting, not after.
          </p>
          <p>
            For students, advocacy and tutoring can go together. I help with the
            schoolwork, and I speak to the school about the adjustments your
            child needs. <Link href="/tutoring">About tutoring</Link>
          </p>
        </div>
      </Section>

      <Section id="questions" title="Common questions about advocacy" band="pale">
        <QuestionList faqs={faqs.advocacy} />
        <Link href="/questions" className="text-link">
          All common questions
        </Link>
      </Section>

      <ContactBand />
    </>
  );
}
