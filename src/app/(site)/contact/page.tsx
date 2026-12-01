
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
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <PageHero
        title="Contact Us"
        lead="Contact Ethery Tech for inquiries about secure radio systems, request a demo, career opportunities, or technical support."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Contact Us" }]}
      />
      {/* Server-rendered so the intro is in the static HTML; the option cards and forms below need the URL query. */}
      <section className="pb-10 pt-16 md:pt-24">
        <div className="container-x">
          <h2 className="h-section">Let’s Connect</h2>
          <p className="lead mt-4 max-w-2xl">Get in touch with us for demos, partnerships, or career opportunities.<br />Our team is ready to assist you.</p>
        </div>
      </section>
      <Suspense fallback={<div className="min-h-[400px]"></div>}>
        <ContactMain />
      </Suspense>
    </main>
  );
};

export default Contact;
