import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { CallButton, Footer, PageHero, UtilityStrip } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <UtilityStrip />
      <Header />
      <main id="main">
    <PageHero
      title="That page isn't here"
      lead="The link may be old, or the address may have a typo. You can go back to the home page, or ring me."
    >
      <div className="btn-row">
        <CallButton />
        <Link href="/" className="btn">
          Go to the home page
        </Link>
      </div>
    </PageHero>
      </main>
      <Footer />
    </>
  );
}
