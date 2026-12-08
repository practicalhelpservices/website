import type { Metadata } from "next";
import { ContactBand, PageHero, QuestionList, Section } from "@/components/ui";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Common questions",
  description:
    "Answers to common questions about mediation, advocacy and tutoring with Amanda: cost, confidentiality, Zoom or in person, support people and whether agreements are binding.",
};

const groups = [
  { id: "general", title: "Getting started", faqs: faqs.general },
  { id: "mediation", title: "Mediation", faqs: faqs.mediation },
  { id: "advocacy", title: "Advocacy", faqs: faqs.advocacy },
  { id: "tutoring", title: "Tutoring", faqs: faqs.tutoring },
];

export default function Questions() {
  return (
    <>
      <PageHero
        title="Common questions"
        lead="If your question isn't here, ring me. The first phone chat is free."
      >
        <ul className="jump-list">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="btn">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {groups.map((g, i) => (
        <Section
          key={g.id}
          id={g.id}
          title={g.title}
          band={i % 2 === 1 ? "alt" : undefined}
        >
          <QuestionList faqs={g.faqs} />
        </Section>
      ))}

      <ContactBand />
    </>
  );
}
