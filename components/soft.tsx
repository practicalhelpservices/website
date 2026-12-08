import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HomeLower } from "@/components/home";
import { NatureHero } from "@/components/NatureHero";
import { CallButton, PhotoSlot, Section } from "@/components/ui";
import { credentials, site } from "@/lib/site";

// Home page options B, C and D: the Signpost content on a white page with a sage accent.
// B: photos of people, services as ruled rows.
// C: full-width landscape hero, services as cards with a small photo each.
// D: as C, with the photo blended softly behind the text across the hero.
// Prices show once, on the services. The full list is on /prices.
// The copy is the same as the base home page (components/home.tsx).

// Stand-ins are free stock photos from Unsplash, there to show the effect.
// They are not Amanda or her clients and must not go live.
type StandIn = { src: string; width: number; height: number; alt: string };

const standIns = {
  conversation: {
    src: "/standins/standin-conversation.jpg",
    width: 1400,
    height: 1000,
    alt: "Two women talking across a cafe table, each with a cup of coffee.",
  },
  table: {
    src: "/standins/standin-table.jpg",
    width: 1400,
    height: 933,
    alt: "Two people talking across a small table beside a bright window.",
  },
  hands: {
    src: "/standins/standin-hands.jpg",
    width: 1400,
    height: 933,
    alt: "An older person's hand resting on another person's hand.",
  },
  homework: {
    src: "/standins/standin-homework.jpg",
    width: 1400,
    height: 788,
    alt: "An older man helping a boy with his homework at a table.",
  },
} satisfies Record<string, StandIn>;

/**
 * A photo that hasn't been taken yet. The brief says what the real one should
 * show. With a stand-in, a stock photo fills the slot and the caption says so.
 */
export function PhotoFrame({
  brief,
  standIn,
  priority = false,
}: {
  brief: string;
  standIn?: StandIn;
  priority?: boolean;
}) {
  if (standIn) {
    return (
      <figure className="photo-frame">
        <Image
          src={standIn.src}
          width={standIn.width}
          height={standIn.height}
          alt={standIn.alt}
          sizes="(min-width: 800px) 50vw, 100vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
        <figcaption>
          Stand-in photo, not Amanda. The real one: {brief}
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="photo-frame">
      <div className="photo-box" role="img" aria-label={`Photo to come: ${brief}`}>
        <strong>Photo to come</strong>
        <span>{brief}</span>
      </div>
    </figure>
  );
}

const services: {
  title: string;
  text: string;
  example: ReactNode;
  price: ReactNode;
  href: string;
  link: string;
  photo?: string;
  standIn?: StandIn;
  cardStandIn?: StandIn;
}[] = [
  {
    title: "Mediation",
    text: "You and someone else can’t agree. I help you both talk it through and reach an agreement, without lawyers or court.",
    example: (
      <>
        <strong>For example:</strong> neighbours arguing over a shared fence,
        where court would cost more than the fence. Separated parents working
        out care of the kids. A falling-out at work.
      </>
    ),
    price: (
      <>
        <strong>From $350 per person</strong> + GST, half day
      </>
    ),
    href: "/mediation",
    link: "How mediation works",
    photo:
      "Amanda at a table with two people, papers between them. The two people are seen from behind or the side.",
    standIn: standIns.table,
  },
  {
    title: "Advocacy",
    text: "You’re dealing with a system that isn’t listening. I come in on your side, to meetings, on calls and in writing.",
    example: (
      <>
        <strong>For example:</strong> an older person stuck with My Aged Care.
        A parent asking a school for reasonable adjustments. Someone whose NDIS
        provider won’t return calls.
      </>
    ),
    price: (
      <>
        <strong>$100 per hour</strong>, same price anywhere
      </>
    ),
    href: "/advocacy",
    link: "How advocacy works",
    photo:
      "Close up of hands: Amanda and an older person going through a letter together.",
    standIn: standIns.hands,
  },
  {
    title: "Tutoring",
    text: "One-to-one help from a registered teacher, for students from primary school to university.",
    example: (
      <>
        <strong>Subjects:</strong> maths, science, English and research skills.
        Students who learn differently are very welcome.
      </>
    ),
    price: (
      <>
        <strong>$65 per hour</strong> online, $85 in person
      </>
    ),
    href: "/tutoring",
    link: "About tutoring",
    cardStandIn: standIns.homework,
  },
];

const fullPrices = (
  <Link href="/prices" className="text-link">
    Full price list
  </Link>
);

/** Option C: a small photo on each card instead of a line icon. */
function ServicePhotoCards() {
  return (
    <Section id="need" title="What do you need help with?">
      <div className="soft-cards">
        {services.map((s) => {
          const photo = s.standIn ?? s.cardStandIn;
          return (
            <article key={s.title} className="soft-card">
              {photo && (
                <Image
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  sizes="(min-width: 1100px) 380px, (min-width: 740px) 50vw, 100vw"
                />
              )}
              <div className="soft-card-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="small muted">{s.example}</p>
                <p className="small">{s.price}</p>
                <Link href={s.href} className="text-link">
                  {s.link}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <p className="small muted">
        The photos on this page are stand-ins. {fullPrices}
      </p>
    </Section>
  );
}

function ServiceRows({ photos }: { photos: boolean }) {
  return (
    <Section id="need" title="What do you need help with?">
      <div className="svc-list">
        {services.map((s) => {
          const body = (
            <div className="svc-body">
              <p>{s.text}</p>
              <p className="small">{s.example}</p>
              <p className="small">{s.price}</p>
              <Link href={s.href} className="text-link">
                {s.link}
              </Link>
            </div>
          );
          return photos && s.photo ? (
            <article key={s.title} className="svc has-photo">
              <div className="svc-text">
                <h3>{s.title}</h3>
                {body}
              </div>
              <PhotoFrame brief={s.photo} standIn={s.standIn} />
            </article>
          ) : (
            <article key={s.title} className="svc">
              <h3>{s.title}</h3>
              {body}
            </article>
          );
        })}
      </div>
      {fullPrices}
    </Section>
  );
}

/** Amanda's photo beside her qualifications. */
function SoftTrust() {
  return (
    <section className="section soft-trust" aria-labelledby="trust-h">
      <div className="container">
        <div className="soft-trust-grid">
          <PhotoSlot size="large" />
          <div className="soft-trust-main">
            <h2 id="trust-h">My qualifications</h2>
            <p>
              Years of professional work with vulnerable people and children,
              and in education.
            </p>
            <ul className="quals">
              {credentials.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  {c.sub && <span>{c.sub}</span>}
                </li>
              ))}
            </ul>
            <Link href="/about" className="text-link">
              Read more about me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A light contact section: one call button, then email and call back as links. */
function SoftContact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-h"
      className="section soft-contact"
    >
      <div className="container">
        <div className="soft-contact-grid">
          <div className="soft-contact-main">
            <h2 id="contact-h">Get in touch</h2>
            {/* The same pairing as the hero: button, with the free chat and
                the hours beside it. */}
            <div className="hero-action">
              <CallButton />
              <p className="hero-free">
                <strong>First phone chat is free</strong>
                <span>{site.hours}</span>
              </p>
            </div>
            <p className="soft-contact-other">
              Or email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>, or{" "}
              <Link href="/contact#call-back">ask for a call back</Link>.
            </p>
          </div>
          <dl className="soft-contact-facts">
            <div>
              <dt>In person</dt>
              <dd>
                North Brisbane and Moreton Bay, in a hired meeting room near
                you.
              </dd>
            </div>
            <div>
              <dt>Online</dt>
              <dd>
                On Zoom, from wherever you are. This is how most mediation
                happens.
              </dd>
            </div>
            <div>
              <dt>For someone else</dt>
              <dd>
                Calling for a parent or a person you support? That&rsquo;s
                fine. They can be on the call too.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function HeroText({ roundPhoto }: { roundPhoto: boolean }) {
  return (
    <div className="hero-main">
      <h1>Mediation and advocacy in North Brisbane and Moreton Bay</h1>
      <p className="lead">
        I&rsquo;m Amanda. I help neighbours, families and businesses settle
        disputes without going to court. I also speak up for people who are
        getting nowhere with aged care, the NDIS or their child&rsquo;s school.
      </p>
      <div className="hero-person">
        {roundPhoto && <PhotoSlot />}
        <p>
          Accredited mediator. Registered teacher. Blue Card and Yellow Card.
          You deal with me, start to finish.
        </p>
      </div>
      {/* One action on the first screen. About and Prices are in the nav. */}
      <div className="hero-action">
        <CallButton />
        <p className="hero-free">
          <strong>First phone chat is free</strong>
          <span>{site.hours}</span>
        </p>
      </div>
    </div>
  );
}

export function SoftHome({
  variant,
}: {
  variant: "photos" | "nature" | "nature-blend";
}) {
  const photos = variant === "photos";
  return (
    <div className={`soft${variant === "nature-blend" ? " theme-blue" : ""}`}>
      {photos ? (
        <section className="hero photo-hero">
          <div className="container">
            <HeroText roundPhoto={false} />
            <PhotoFrame
              brief="Amanda at a table by a window, mid-conversation, a cup of tea in front of her. The person she is talking to is seen from behind."
              standIn={standIns.conversation}
              priority
            />
          </div>
        </section>
      ) : (
        <NatureHero blend={variant === "nature-blend"}>
          <HeroText roundPhoto />
        </NatureHero>
      )}
      {variant !== "photos" ? (
        <ServicePhotoCards />
      ) : (
        <ServiceRows photos={photos} />
      )}
      <HomeLower
        prices={false}
        trust={<SoftTrust />}
        contact={<SoftContact />}
      />
    </div>
  );
}
