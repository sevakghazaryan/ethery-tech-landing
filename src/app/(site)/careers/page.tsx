import Link from "next/link";
import Join from "@/components/Careers/Join";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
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
    <main>
      <PageHero
        title="Careers"
        eyebrow="Join the team"
        lead="Join Ethery Tech and build the future of secure radio systems."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Careers" }]}
        actions={<Link href="/contact/?form=careers" className="btn-primary">Join Us <ArrowRight /></Link>}
      />
      <Join />
      <CtaBand
        title={<>Ready to <span className="text-brand-light">join us?</span></>}
        text="Send your CV and tell us what you would like to build."
        primaryHref="/contact/?form=careers"
        primaryLabel="Apply now"
      />
    </main>
  );
}
