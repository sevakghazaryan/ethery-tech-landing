import Catalog from "@/components/Products/Catalog";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import { ProductItems } from "@/app/api/data";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateSEOMetadata({
  title: "Ethery Tech | Products",
  description: "Integrated radio systems, UAV modules, industrial radios, smart metering, repeaters, and OEM solutions. Secure encrypted communication.",
  keywords: [
    "radio communication products",
    "tactical radio systems",
    "UAV radio modules",
    "industrial radio equipment",
    "smart metering solutions",
    "frequency hopping radios",
    "encrypted communication devices",
    "DMR handheld radios",
    "OEM radio solutions",
  ],
  canonicalPath: "/products/",
  ogImage: `${SITE_URL}/images/products/integrated-radio-systems-light.webp`,
});

export default function Products() {
  return (
    <main>
      <PageHero
        title="Products"
        eyebrow={`${ProductItems.length} radio systems and modules`}
        lead="Integrated radio systems, handheld radios, UAV and industrial modules, repeaters, smart metering and OEM platforms, all with secure, encrypted communication."
        breadcrumbs={[{ href: "/", text: "Home" }, { text: "Products" }]}
      />
      <Catalog />
      <CtaBand title={<>Not sure which radio fits? <span className="text-brand-light">Ask an engineer.</span></>} text="Tell us your range, terrain and payload. We will recommend the right system and integration path." />
    </main>
  );
}
