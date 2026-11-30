import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

// Headline figures, copied with their qualifiers from the product data.
const proof = [
  { value: "Up to 100 km", label: "coverage", source: "Et Air 100" },
  { value: "Up to 50 km", label: "line-of-sight", source: "Et DMR 100" },
  { value: "MIL-STD-810G", label: "compliant", source: "Et DMR 100" },
  { value: "Up to 15 years", label: "battery life", source: "Et Meter 100" },
];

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
    <div className="relative border-y border-white/10 bg-[#081325]">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.value} className="flex flex-col bg-[#081325] px-4 py-5 sm:py-6 [&:nth-child(odd)]:pl-0 lg:[&:nth-child(odd)]:pl-4 lg:first:!pl-0">
              <dt className="order-last mt-1 text-sm text-white/65">{p.label} · <span className="whitespace-nowrap">{p.source}</span></dt>
              <dd className="whitespace-nowrap text-lg font-bold sm:text-2xl xl:text-3xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Hero;
