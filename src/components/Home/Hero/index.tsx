import Image from "next/image";
import FigureBand, { type Figure } from "@/components/ui/FigureBand";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";
import { productFacts } from "@/app/api/catalog";
import { ProductItems } from "@/app/api/data";

// Headline figures: the strongest fact for each audience the hero names, one
// product each, so every cell links to a different product page:
//   Et Air 100 (UAVs): longest range in the catalog
//   Et Bridge 100 (rugged/obstructed areas): coverage extension
//   Et DMR 100 (defense): the only military standard in the catalog
//   Et Meter 100 (utilities): battery life
// Value and label are read from the product data (the same figures the product
// pages show), so the home page cannot drift from them. Picks are
// [product id, index into that product's highlights].
const PICKS: [id: string, highlight: number][] = [
  ["et-air-100", 0],
  ["et-bridge-100", 0],
  ["et-dmr-100", 2],
  ["et-meter-100", 0],
];

const proof: Figure[] = PICKS.map(([id, i]) => {
  const fact = productFacts[id]?.highlights[i];
  const product = ProductItems.find((p) => p.id === id);
  // Fail the build rather than ship a band with a missing figure.
  if (!fact || !product) throw new Error(`Home figure missing: ${id} highlight ${i}`);
  return { value: fact.value, label: fact.label, source: { name: product.title, href: `/product/${id}/` } };
});

const Hero = () => (
  <section className="relative overflow-hidden bg-night text-white">
    <div aria-hidden="true" className="absolute inset-0 bg-grid" />
    <div aria-hidden="true" className="absolute inset-0 bg-glow" />
    <div className="container-x relative grid items-center gap-8 pb-10 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-16 lg:pt-20">
      <div className="min-w-0">
        <p className="hero-in eyebrow-on-dark flex flex-wrap gap-x-2"><span className="whitespace-nowrap"><span className="sm:hidden">FHSS</span><span className="hidden sm:inline">Frequency hopping</span> ·</span><span className="whitespace-nowrap">Encryption ·</span><span className="whitespace-nowrap">Real-time</span></p>
        <h1 className="hero-in mt-5 text-[40px] [animation-delay:60ms] font-bold leading-[1.04] tracking-[-0.02em] sm:text-6xl">
          Radio Systems, Redefined by Simplicity
        </h1>
        <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:120ms]">
          Secure, lightweight, and adaptable radio systems for military operations, UAVs and industrial
          applications - all with minimal training, maximum efficiency, and full customization.
        </p>
        <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row [animation-delay:180ms]">
          <Link href="/contact/?form=demo" className="btn-primary">Request demo <ArrowRight /></Link>
          <Link href="/products/" className="btn-on-dark">Explore products</Link>
        </div>
      </div>
      <div className="hero-in-photo relative mx-auto w-full max-w-[280px] sm:max-w-sm lg:max-w-none [animation-delay:150ms]">
        <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand/30 blur-[90px]" />
        <Image
          src="/images/hero/hero-image.webp"
          alt="Ethery Tech secure radio communication systems for defense, UAV, and industrial applications"
          width={1267}
          height={1143}
          priority
          sizes="(min-width: 1024px) 560px, (min-width: 640px) 384px, 280px"
          className="relative mx-auto h-auto w-full max-w-[560px]"
        />
      </div>
    </div>
    {/* Solid full-width band (no grid behind it) so the figures read as one strip. */}
    <FigureBand
      nowrapValues
      figures={proof}
    />
  </section>
);

export default Hero;
