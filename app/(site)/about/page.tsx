import type { Metadata } from "next";
import {
  CallButton,
  ContactBand,
  CredentialTiles,
  PhotoSlot,
  Section,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About Amanda",
  description:
    "I'm Amanda, an accredited mediator and registered teacher in North Brisbane and Moreton Bay. My qualifications, my background and how I work.",
};

export default function About() {
  return (
    <>
      <section className="hero band-pale">
        <div className="container">
          <div className="hero-aside">
            <PhotoSlot size="large" />
          </div>
          <div className="hero-main">
            <h1>About Amanda</h1>
            <p className="placeholder">
              [ABOUT SPIEL: 150 to 300 words from Amanda, in her own words]
            </p>
            <p>You deal with me, start to finish.</p>
            <div className="btn-row">
              <CallButton />
            </div>
          </div>
        </div>
      </section>

      <Section id="qualifications" title="My qualifications">
        <CredentialTiles onWhite />
        <p className="small">
          Years of professional work with vulnerable people and children, and in
          education.
        </p>
      </Section>

      <Section id="where" title="Where I work" band="alt">
        <div className="prose">
          <p>
            <strong>In person:</strong> North Brisbane and Moreton Bay, in a
            hired meeting room near you.
          </p>
          <p>
            <strong>Online:</strong> on Zoom, from wherever you are. This is how
            most mediation happens.
          </p>
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
