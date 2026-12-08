import Link from "next/link";
import type { ReactNode } from "react";
import {
  ContactBand,
  CredentialTiles,
  PriceTable,
  Section,
  Steps,
} from "@/components/ui";
import {
  advocacyPriceNote,
  advocacyPrices,
  mediationPrices,
  tutoringPrices,
} from "@/lib/site";

// Sections shared by the home page and its variants.

const iconProps = {
  width: 40,
  height: 40,
  viewBox: "0 0 40 40",
  fill: "none",
  "aria-hidden": true,
  className: "service-icon",
} as const;
const stroke = {
  stroke: "#13294B",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const baseline = (
  <path
    d="M4 32h32"
    style={{ stroke: "var(--orange)" }}
    strokeWidth="2.6"
    strokeLinecap="round"
  />
);

/** The three full service cards from the base Signpost home page. */
export function ServiceCards() {
  return (
      <Section id="need" title="What do you need help with?">
        <div className="grid-3">
          <article className="service-card">
            <svg {...iconProps}>
              <path d="M6 26l8-8 6 6M34 26l-8-8-6 6M14 18l6-6 6 6" {...stroke} />
              {baseline}
            </svg>
            <h3>Mediation</h3>
            <p>
              You and someone else can&rsquo;t agree. I help you both talk it
              through and reach an agreement, without lawyers or court.
            </p>
            <div className="example-box">
              <strong>For example:</strong> neighbours arguing over a shared
              fence, where court would cost more than the fence. Separated
              parents working out care of the kids. A falling-out at work.
            </div>
            <p className="small">
              <strong>From $350 per person</strong> + GST, half day
            </p>
            <Link href="/mediation" className="btn">
              How mediation works
            </Link>
          </article>

          <article className="service-card">
            <svg {...iconProps}>
              <path d="M10 30V14a4 4 0 0 1 4-4h14l-4 6 4 6H14" {...stroke} />
              {baseline}
            </svg>
            <h3>Advocacy</h3>
            <p>
              You&rsquo;re dealing with a system that isn&rsquo;t listening. I
              come in on your side, to meetings, on calls and in writing.
            </p>
            <div className="example-box">
              <strong>For example:</strong> an older person stuck with My Aged
              Care. A parent asking a school for reasonable adjustments. Someone
              whose NDIS provider won&rsquo;t return calls.
            </div>
            <p className="small">
              <strong>$100 per hour</strong>, same price anywhere
            </p>
            <Link href="/advocacy" className="btn">
              How advocacy works
            </Link>
          </article>

          <article className="service-card">
            <svg {...iconProps}>
              <path
                d="M6 12l14-6 14 6-14 6-14-6zM12 15v8c0 2 4 4 8 4s8-2 8-4v-8"
                {...stroke}
              />
              {baseline}
            </svg>
            <h3>Tutoring</h3>
            <p>
              One-to-one help from a registered teacher, for students from
              primary school to university.
            </p>
            <div className="example-box">
              <strong>Subjects:</strong> maths, science, English and research
              skills. Students who learn differently are very welcome.
            </div>
            <p className="small">
              <strong>$65 per hour</strong> online, $85 in person
            </p>
            <Link href="/tutoring" className="btn">
              About tutoring
            </Link>
          </article>
        </div>
      </Section>
  );
}

/**
 * Everything below the first screen: steps, prices, trust, contact.
 * With prices off, the price list is left to the service cards and /prices.
 */
export function HomeLower({
  prices = true,
  contact = <ContactBand />,
  trust,
}: {
  prices?: boolean;
  contact?: ReactNode;
  trust?: ReactNode;
}) {
  return (
    <>
      <Section id="how" title="How mediation works" band="alt">
        <Steps />
        {prices && (
          <Link href="/prices" className="text-link show-mobile">
            Full price list
          </Link>
        )}
      </Section>

      {prices && (
      <div className="hide-mobile">
        <Section id="prices" title="Full price list">
          <div className="grid-3">
            <PriceTable title="Mediation" rows={mediationPrices} />
            <PriceTable
              title="Advocacy"
              rows={advocacyPrices}
              note={advocacyPriceNote}
            />
            <PriceTable title="Tutoring" rows={tutoringPrices} />
          </div>
        </Section>
      </div>
      )}

      {trust ?? (
      <section className="section band-pale home-trust">
        <div className="container">
          <div className="grid-2">
            <div className="section-stack">
              <h2>My qualifications</h2>
              <CredentialTiles />
              <p className="small">
                Years of professional work with vulnerable people and children,
                and in education. <Link href="/about">Read more about me</Link>
              </p>
            </div>
            <div className="section-stack">
              <h2>Where I work</h2>
              <p>
                <strong>In person:</strong> North Brisbane and Moreton Bay, in a
                hired meeting room near you.
              </p>
              <p>
                <strong>Online:</strong> on Zoom, from wherever you are. This is
                how most mediation happens.
              </p>
              <div className="map-slot hide-mobile">
                Simple map: North Brisbane and Moreton Bay shaded
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {contact}
    </>
  );
}
