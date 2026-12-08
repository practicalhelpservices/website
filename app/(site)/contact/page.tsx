import type { Metadata } from "next";
import { CallBackForm } from "@/components/CallBackForm";
import { CallButton, PhotoSlot, Section } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Ring Amanda on 0494 010 345, Monday to Friday, 9am to 4pm, email, or ask for a call back. The first phone chat is free.",
};

export default function Contact() {
  return (
    <>
      <section className="hero band-pale">
        <div className="container">
          <div className="hero-main">
            <h1>Get in touch</h1>
            <p className="lead">
              The first phone chat is free. You tell me what&rsquo;s happening,
              and I tell you whether I can help and what it&rsquo;s likely to
              cost.
            </p>
            <div className="hero-person">
              <PhotoSlot />
              <p>
                You deal with me, Amanda, from the first call to the end.
              </p>
            </div>
          </div>
          <aside className="card card-strong hero-aside" aria-labelledby="ways-h">
            <h2 id="ways-h">Phone is best</h2>
            <dl className="price-rows ruled">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={site.phoneHref}>{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{site.hoursShort}</dd>
              </div>
            </dl>
            <p className="note">
              Email:{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />I reply during working hours.
            </p>
            <CallButton block />
          </aside>
        </div>
      </section>

      <Section id="call-back" title="Prefer I call you?">
        <p className="small">Short form, two minutes.</p>
        <CallBackForm />
      </Section>

      <Section id="else" title="Good to know" band="alt">
        <div className="prose">
          <p>
            Calling for someone else, like a parent or a person you support?
            That&rsquo;s fine. They can be on the call too.
          </p>
          <p>
            <strong>In person:</strong> North Brisbane and Moreton Bay, in a
            hired meeting room near you.
          </p>
          <p>
            <strong>Online:</strong> on Zoom, from wherever you are.
          </p>
        </div>
      </Section>
    </>
  );
}
