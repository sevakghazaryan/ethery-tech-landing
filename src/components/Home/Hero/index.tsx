import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/Icons";

// Proof figures come from the product data (see app/api/catalog.ts).
const proof = [
  { value: "100 km", label: "UAV link range", source: "Et Air 100" },
  { value: "50 km", label: "Line-of-sight handheld", source: "Et DMR 100" },
  { value: "MIL-STD-810G", label: "Rugged handheld", source: "Et DMR 100" },
  { value: "15 yrs", label: "Metering battery life", source: "Et Meter 100" },
];

const Hero = () => (
  <section className="relative overflow-hidden bg-night text-white">
    <div aria-hidden="true" className="absolute inset-0 bg-grid" />
    <div aria-hidden="true" className="absolute inset-0 bg-glow" />
    <div className="container-x relative grid items-center gap-10 pb-12 pt-12 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-16 lg:pt-20">
      <div className="min-w-0">
        <p className="eyebrow-on-dark">Frequency hopping · Encrypted · Rugged</p>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.04] tracking-[-0.02em] sm:text-6xl">
          Secure radio links for defense, drones and industry
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
          Secure, lightweight, and adaptable radio systems for military operations, UAVs and industrial
          applications - all with minimal training, maximum efficiency, and full customization.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact/?form=demo" className="btn-primary">Request a demo <ArrowRight /></Link>
          <Link href="/products/" className="btn-on-dark">Explore products</Link>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand/30 blur-[90px]" />
        <Image
          src="/images/hero/hero-image.webp"
          alt="Ethery Tech secure radio communication systems for defense, UAV, and industrial applications"
          width={1267}
          height={1143}
          priority
          sizes="(min-width: 1024px) 560px, 90vw"
          className="relative mx-auto h-auto w-full max-w-[560px]"
        />
        <div className="absolute left-0 top-[12%] hidden rounded-xl border border-white/10 bg-night/85 px-4 py-3 backdrop-blur sm:block">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">Link security</p>
          <p className="mt-1 font-semibold">Frequency hopping + encryption</p>
        </div>
        <div className="absolute bottom-[10%] right-0 hidden rounded-xl border border-white/10 bg-night/85 px-4 py-3 backdrop-blur sm:block">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">Traffic</p>
          <p className="mt-1 font-semibold">Voice · Data · Video · Files</p>
        </div>
      </div>
    </div>
    <div className="relative border-t border-white/10">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.value} className="flex flex-col-reverse bg-night px-4 py-6 [&:nth-child(odd)]:pl-0 lg:[&:nth-child(odd)]:pl-4 lg:first:!pl-0">
              <dt className="mt-1 text-sm text-white/65">{p.label} · {p.source}</dt>
              <dd className="whitespace-nowrap text-xl font-bold sm:text-3xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Hero;
