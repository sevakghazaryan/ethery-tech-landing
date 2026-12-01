import Link from "next/link";
import Join from "@/components/Careers/Join";
import PageHero from "@/components/ui/PageHero";
import { ArrowRight } from "@/components/ui/Icons";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Careers",
  description: "Join Ethery Tech and build the future of secure radio systems. We value passion, curiosity, and innovation in wireless technology.",
  keywords: [
    "ethery tech careers",
    "radio engineering jobs",
    "wireless technology careers",
    "communication systems jobs",
    "hardware engineer positions",
    "software engineer jobs",
    "RF engineer careers",
  ],
  canonicalPath: "/careers/",
  ogImage: `${SITE_URL}/images/careers/careers.webp`,
});

export default function Careers() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <PageHero
        title="Careers"
        lead="Join Ethery Tech and build the future of secure radio systems."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Careers" }]}
        actions={<Link href="/contact/?form=careers" className="btn-primary">Join Us <ArrowRight /></Link>}
      />
      <Join />
    </main>
  );
}
