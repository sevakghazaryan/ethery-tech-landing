
import React, { Suspense } from "react";
import PageHero from "@/components/ui/PageHero";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";
import ContactMain from "@/components/Contact/ContactMain";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Contact Us",
  description: "Contact Ethery Tech for inquiries about secure radio systems, request a demo, career opportunities, or technical support.",
  keywords: [
    "contact ethery tech",
    "radio communication inquiry",
    "request demo",
    "technical support",
    "sales inquiry",
    "partner with ethery tech",
  ],
  canonicalPath: "/contact/",
  ogImage: `${SITE_URL}/images/contact-page/contact.webp`,
});

const Contact = () => {

  /**
   * 
   * Contact Page
   */

  return (
    <main>
      <PageHero
        title="Contact Us"
        eyebrow="Talk to Ethery Tech"
        lead="Contact Ethery Tech for inquiries about secure radio systems, request a demo, career opportunities, or technical support."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Contact Us" }]}
      />
      <Suspense fallback={<div className="min-h-[400px]"></div>}>
        <ContactMain />
      </Suspense>
    </main>
  );
};

export default Contact;
