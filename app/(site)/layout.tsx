import { Header } from "@/components/Header";
import { OptionBar } from "@/components/OptionBar";
import { Footer, UtilityStrip } from "@/components/ui";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <OptionBar />
      <UtilityStrip />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
