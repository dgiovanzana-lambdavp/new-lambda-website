import type { Metadata } from "next";
import AboutPage from "./AboutPage";
import { aboutMetaDescription } from "@/lib/agent/about-copy";

export const metadata: Metadata = {
  title: "About | Lambda Capital",
  description: aboutMetaDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Lambda Capital",
    description: aboutMetaDescription,
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Lambda Capital",
    description: aboutMetaDescription,
  },
};

export default function Page() {
  return <AboutPage />;
}
