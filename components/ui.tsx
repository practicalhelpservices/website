import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  credentials,
  mediationSteps,
  site,
  type Faq,
  type PriceRow,
} from "@/lib/site";

export function CallButton({ block = false }: { block?: boolean }) {
  return (
    <a
      href={site.phoneHref}
      className={`btn btn-call${block ? " btn-block" : ""}`}
    >
      Call {site.phone}
    </a>
  );
}

export function PhotoSlot({
  size = "round",
}: {
  size?: "round" | "large";
}) {
  // A stock stand-in (Pexels, Marcus Aurelius) until Amanda's photo arrives.
  // Swap for amanda-practical-help-services-brisbane.jpg:
  // object-fit: cover; object-position: center 30%.
  return (
    <div className={`photo-slot photo-${size}`}>
      <Image
        src="/standins/standin-portrait.jpg"
        alt="Stand-in photo, not Amanda"
        title="Stand-in photo, not Amanda"
        fill
        sizes={size === "large" ? "420px" : "320px"}
      />
      {size === "large" && (
        <span className="photo-slot-note">Stand-in photo, not Amanda</span>
      )}
    </div>
  );
}

export function PriceRows({
  rows,
  ruled = false,
}: {
  rows: PriceRow[];
  ruled?: boolean;
}) {
  return (
    <dl className={`price-rows${ruled ? " ruled" : ""}`}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.price}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The navy-bordered price card used in page heroes. */
export function PriceCard({
  id,
  title,
  rows,
  note,
  link,
}: {
  id: string;
  title: string;
  rows: PriceRow[];
  note?: string;
  link?: { href: string; label: string };
}) {
  return (
    <aside className="card card-strong hero-aside" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <PriceRows rows={rows} ruled />
      {note && <p className="note">{note}</p>}
      {link && (
        <Link href={link.href} className="text-link small">
          {link.label}
        </Link>
      )}
      <CallButton block />
      <p className="hero-hours">{site.hoursShort}</p>
    </aside>
  );
}

export function PriceTable({
  title,
  rows,
  note,
}: {
  title: string;
  rows: PriceRow[];
  note?: string;
}) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <PriceRows rows={rows} ruled={Boolean(note)} />
      {note && <p className="note">{note}</p>}
    </div>
  );
}

export function PageHero({
  title,
  lead,
  aside,
  children,
}: {
  title: string;
  lead: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="hero band-pale">
      <div className="container">
        <div className="hero-main">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function Section({
  title,
  id,
  band,
  children,
}: {
  title?: string;
  id?: string;
  band?: "pale" | "alt";
  children: ReactNode;
}) {
  const headingId = id ? `${id}-h` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`section${band ? ` band-${band}` : ""}`}
    >
      <div className="container">
        {title && <h2 id={headingId}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function Steps({
  steps = mediationSteps,
}: {
  steps?: { title: string; text: string }[];
}) {
  return (
    // role="list": Safari drops list semantics when list-style is none.
    <ol className="steps" role="list">
      {steps.map((step, i) => (
        <li key={step.title}>
          <span className="step-num" aria-hidden="true">
            {i + 1}
          </span>
          <strong className="step-title">{step.title}</strong>
          <span>{step.text}</span>
        </li>
      ))}
    </ol>
  );
}

export function CredentialTiles({ onWhite = false }: { onWhite?: boolean }) {
  return (
    <ul className={`tiles${onWhite ? " on-white" : ""}`}>
      {credentials.map((c) => (
        <li key={c.title}>
          <strong>{c.title}</strong>
          {c.sub}
        </li>
      ))}
    </ul>
  );
}

export function Cases({
  cases,
}: {
  cases: { title: string; kind: string; text: string; link?: { href: string; label: string } }[];
}) {
  return (
    <>
      <p className="small muted">Examples, not real clients.</p>
      <div className="cases">
        {cases.map((c) => (
          <article key={c.title} className="case">
            <p className="case-kind">{c.kind}</p>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            {c.link && (
              <Link href={c.link.href} className="text-link">
                {c.link.label}
              </Link>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

export function QuestionList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="qa">
      {faqs.map((faq) => (
        <div key={faq.q}>
          <h3>{faq.q}</h3>
          <p>{faq.a}</p>
        </div>
      ))}
    </div>
  );
}

/** Phone, email and call back. A navy band with the call button on mobile. */
export function ContactBand({ title = "Get in touch" }: { title?: string }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-h"
      className="section contact-band"
    >
      <div className="container">
        <h2 id="contact-h">{title}</h2>
        <div className="trio">
          <a href={site.phoneHref} className="trio-phone">
            <span className="trio-label">Phone (best)</span>
            <span className="trio-main">
              <span className="only-mobile">Call </span>
              {site.phone}
            </span>
            <span className="trio-sub">{site.hoursShort}</span>
          </a>
          <a href={`mailto:${site.email}`} className="trio-email">
            <span className="trio-label">Email</span>
            <span className="trio-main">{site.email}</span>
            <span className="trio-sub">I reply during working hours</span>
          </a>
          <Link href="/contact#call-back">
            <span className="trio-label">Prefer I call you?</span>
            <span className="trio-main">Ask for a call back</span>
            <span className="trio-sub">Short form, two minutes</span>
          </Link>
        </div>
        <p className="contact-hours">{site.hoursShort}</p>
        <p className="small contact-note">
          Calling for someone else, like a parent or a person you support?
          That&rsquo;s fine. They can be on the call too.
        </p>
      </div>
    </section>
  );
}

export function UtilityStrip() {
  return (
    <div className="utility">
      <div className="container">
        <span>First phone chat is free. {site.hours}</span>
        <a href={site.phoneHref}>Call {site.phone}</a>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          {site.name}, Amanda {site.surname}. ABN {site.abn}
        </p>
        <ul>
          <li>
            <Link href="/questions">Common questions</Link>
          </li>
          <li>
            <Link href="/accessibility">Accessibility</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy</Link>
          </li>
          <li>
            <a href={site.facebook}>Facebook</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
