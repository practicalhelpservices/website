import type { Metadata } from "next";
import Link from "next/link";
import {
  ContactBand,
  PageHero,
  PriceCard,
  QuestionList,
  Section,
} from "@/components/ui";
import { faqs, tutoringPriceNote, tutoringPrices } from "@/lib/site";

export const metadata: Metadata = {
  title: "One-to-one tutoring with a registered teacher",
  description:
    "One-to-one tutoring in maths, science, English and research skills with a registered teacher, primary school to university. $65 an hour online, $85 in person. North Brisbane and Moreton Bay.",
};

export default function Tutoring() {
  return (
    <>
      <PageHero
        title="One-to-one tutoring with a registered teacher"
        lead="One-to-one help from a registered teacher, for students from primary school to university."
        aside={
          <PriceCard
            id="price-h"
            title="What tutoring costs"
            rows={tutoringPrices}
            note={tutoringPriceNote}
          />
        }
      />

      <Section id="subjects" title="What I teach">
        <div className="prose">
          <p>
            <strong>Subjects:</strong> maths, science, English and research
            skills. Students who learn differently are very welcome.
          </p>
          <p>
            <strong>Who:</strong> primary school, high school and university
            students.
          </p>
          <p>
            <strong>Where:</strong> online, or in person at your home or at
            school.
          </p>
        </div>
      </Section>

      <Section id="how" title="How I work with a student" band="alt">
        <div className="prose">
          <p>
            I start by finding out how the student learns: what they&rsquo;re
            good at, what they find hard, and how they like to work. Then I plan
            the sessions around that.
          </p>
          <p>
            I check in with the student and their family as things go, and
            change the plan when it isn&rsquo;t working.
          </p>
          <p>
            I&rsquo;m a registered teacher with a Blue Card and a Yellow Card.{" "}
            <Link href="/about">My qualifications</Link>
          </p>
        </div>
      </Section>

      <Section id="school" title="Tutoring and advocacy together">
        <div className="prose">
          <p>
            If your child needs adjustments at school as well as help with the
            work, I can do both. I help with the schoolwork, and I speak to the
            school about the adjustments your child needs.{" "}
            <Link href="/advocacy">How advocacy works</Link>
          </p>
        </div>
      </Section>

      <Section id="questions" title="Common questions about tutoring" band="pale">
        <QuestionList faqs={faqs.tutoring} />
        <Link href="/questions" className="text-link">
          All common questions
        </Link>
      </Section>

      <ContactBand />
    </>
  );
}
