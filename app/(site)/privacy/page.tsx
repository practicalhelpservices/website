import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What information Practical Help Services Brisbane collects through this website, what it's used for, and how to see or correct it.",
};

export default function Privacy() {
  return (
    <>
      <PageHero
        title="Privacy"
        lead="I only collect what I need to reply to you and to do the work you've asked me to do."
      />

      <Section id="site" title="This website">
        <div className="prose">
          <ul>
            <li>This site has no advertising and no tracking cookies.</li>
            <li>
              If you use the call-back form, I get your name, your phone number,
              what it&rsquo;s about and the best time to ring. I use that to ring
              you back, and for nothing else.
            </li>
            <li>
              The company that hosts this site keeps standard technical logs of
              visits, as every web host does.
            </li>
          </ul>
        </div>
      </Section>

      <Section id="clients" title="When you contact me or work with me" band="alt">
        <div className="prose">
          <ul>
            <li>
              What you tell me is confidential. I don&rsquo;t pass it on to
              anyone without your consent.
            </li>
            <li>
              The exception is the rare case where the law requires it, such as
              an immediate risk of harm. I&rsquo;ll explain those limits before
              we start.
            </li>
            <li>I don&rsquo;t sell or share your details.</li>
          </ul>
        </div>
      </Section>

      <Section id="yours" title="Seeing or correcting your information">
        <div className="prose">
          <p>
            To see what I hold about you, correct it or ask me to delete it,
            ring <a href={site.phoneHref}>{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <p className="small muted">
            {site.name}, ABN {site.abn}
          </p>
        </div>
      </Section>
    </>
  );
}
