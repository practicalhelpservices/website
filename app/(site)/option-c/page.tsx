import type { Metadata } from "next";
import { SoftHome } from "@/components/soft";

// Draft home page for review. Not linked from the site and not indexed.
export const metadata: Metadata = {
  title: "Draft home page, option C",
  robots: { index: false, follow: false },
};

export default function OptionC() {
  return <SoftHome variant="nature-blend" />;
}
