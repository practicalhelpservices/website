import Link from "next/link";
import { HomeLower, ServiceCards } from "@/components/home";
import { CallButton, PhotoSlot } from "@/components/ui";

export default function Home() {
  return (
    <>
      <section className="hero band-pale home-hero">
        <div className="container">
          <div className="hero-main">
            <h1>Mediation and advocacy in North Brisbane and Moreton Bay</h1>
            <p className="lead">
              I&rsquo;m Amanda. I help neighbours, families and businesses
              settle disputes without going to court. I also speak up for people
              who are getting nowhere with aged care, the NDIS or their
              child&rsquo;s school.
            </p>
            <div className="hero-person">
              <PhotoSlot />
              <p>
                Accredited mediator. Registered teacher. Blue Card and Yellow
                Card. You deal with me, start to finish.
              </p>
            </div>
            <div className="btn-row">
              <CallButton />
              <Link href="/about" className="btn">
                About Amanda
              </Link>
            </div>
            <p className="hero-fine">
              First phone chat is free. <Link href="/prices">See prices</Link>
            </p>
          </div>
          <div className="hero-aside">
            <PhotoSlot size="large" />
          </div>
        </div>
      </section>

      <ServiceCards />
      <HomeLower />
    </>
  );
}
