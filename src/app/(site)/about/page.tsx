import Image from "next/image";
import Story from "@/components/About/Story";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | About Us",
  description: "Innovative secure radio communication technologies keeping you connected anywhere. Built for critical operations with reliability and customization.",
  keywords: [
    "about ethery tech",
    "radio communication company",
    "secure communication technology",
    "wireless systems manufacturer",
    "tactical radio company",
    "defense communication solutions",
  ],
  canonicalPath: "/about/",
  ogImage: `${SITE_URL}/images/about/about.webp`,
});

export default function AboutUs() {
  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <PageHero
        title="About Us"
        lead="Learn about Ethery Tech's mission to deliver innovative, secure radio communication technologies that keep you connected - anywhere, anytime."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "About Us" }]}
      />
      <Story />
      <CtaBand
        primaryHref="mailto:contact@ethery.tech"
        primaryLabel="Contact Our Team"
        showEmail={false}
        media={
          <Image
            src="/images/about/radio-two-transparent.webp"
            alt="Ethery Tech tactical radio communication device"
            width={800}
            height={800}
            sizes="(min-width: 1024px) 380px, 70vw"
            className="h-auto w-full max-w-[340px]"
          />
        }
      />
    </main>
  );
}
