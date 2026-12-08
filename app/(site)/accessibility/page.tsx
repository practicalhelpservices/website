import type { Metadata } from "next";
import { ContactBand, PageHero, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "How this website is built to be easy to read and use, and the adjustments Amanda can make for phone calls and sessions.",
};

export default function Accessibility() {
  return (
    <>
      <PageHero
        title="Accessibility"
        lead="This site is built to be easy to read and easy to use. If any part of it gets in your way, tell me and I'll fix it."
      />

      <Section id="site" title="This website">
        <div className="prose">
          <ul>
            <li>
              The typeface is Atkinson Hyperlegible, which was designed for
              readers with low vision.
            </li>
            <li>The text is large, with strong contrast against the page.</li>
            <li>
              You can zoom to 200% and the text reflows without sideways
              scrolling.
            </li>
            <li>
              Every link, button and form field works with a keyboard and has a
              text label for screen readers.
            </li>
            <li>Nothing moves, flashes or plays by itself.</li>
          </ul>
          <p>
            The site is built to meet the Web Content Accessibility Guidelines
            (WCAG) 2.2 at level AA.
          </p>
        </div>
      </Section>

      <Section id="sessions" title="Phone calls and sessions" band="alt">
        <div className="prose">
          <p>Tell me what you need when you get in touch. I can:</p>
          <ul>
            <li>
              give you written material in large print, plain language or
              digital form
            </li>
            <li>book a room that&rsquo;s quiet and low on sensory load</li>
            <li>allow extra time to think</li>
            <li>work through a support person or communication assistant</li>
            <li>change how I communicate to suit you</li>
          </ul>
        </div>
      </Section>

      <Section id="problem" title="If something doesn't work">
        <div className="prose">
          <p>
            Ring me on <a href={site.phoneHref}>{site.phone}</a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> and tell me what
            went wrong. I&rsquo;ll give you the information another way and get
            the problem fixed.
          </p>
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
