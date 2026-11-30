import { ProductItems } from "@/app/api/data";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import { ArrowRight, Check, Mail } from "@/components/ui/Icons";
import { familyAnchor, familyOf, productFacts, solutionsUsing } from "@/app/api/catalog";
import { generateSEOMetadata, SITE_URL } from "@/utils/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";


const titles: Record<string, { title: string; description: string }> = {
  "et-net-100": {
    title: "Ethery Tech | Et Net 100",
    description: "Encrypted with frequency hopping, real-time chat and data; coverage up to 5 km (handheld-base) / 10 km (base-endpoint); data rates up to 0.7 Mbps.",
  },
  "et-net-200": {
    title: "Ethery Tech | Et Net 200",
    description: "Adds real-time voice to Et Net 100 features. Secure hopping, 5 km/10 km coverage, and data up to 0.7 Mbps for field teams.",
  },
  "et-dmr-100": {
    title: "Ethery Tech | Et DMR 100",
    description: "DMR-compatible handheld radio with single-band or FHSS modes. Up to 50 km line-of-sight, 5 km urban range, MIL-STD-810G compliant for secure field operations.",
  },
  "et-air-100": {
    title: "Ethery Tech | Et Air 100",
    description: "UAV module for telemetry, control, and payload data. Up to 100 km range, 2.2 Mbps single-band or 0.7 Mbps hopping; compact for easy integration.",
  },
  "et-industrial-100": {
    title: "Ethery Tech | Et Industrial 100",
    description: "Compact, rugged radio module for automation and IIoT. Up to 2 km range, Bluetooth/BLE/Wi-Fi integration, and robust performance in interference-heavy environments.",
  },
  "et-bridge-100": {
    title: "Ethery Tech | Et Bridge 100",
    description: "Repeater device to extend coverage up to 50 km. Supports frequency-hopping and single-band modes, ensuring reliable comms in obstructed environments.",
  },
  "et-meter-100": {
    title: "Ethery Tech | Et Meter 100",
    description: "Low-power mesh radio for utility metering. Up to 15 years battery life, scalable deployments, and reliable data reporting for electricity, water, and gas.",
  },
  "et-platform-100": {
    title: "Ethery Tech | Et Platform 100",
    description: "Customizable OEM radio module with hardware + software integration. Multi-purpose architecture, rapid prototyping, and scalable foundation for next-gen wireless devices.",
  },
};



export async function generateMetadata({
                                         params,
                                       }: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id: productId } = await params;
  const productMeta = titles[productId];
  const product = ProductItems.find((p) => p.id === productId);

  if (!productMeta || !product) {
    return {
      title: "Ethery Tech | Product Not Found",
      description: "The requested product could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return generateSEOMetadata({
    title: productMeta.title,
    description: productMeta.description,
    keywords: [
      product.title,
      "radio communication",
      "secure radio",
      "wireless system",
      "encrypted communication",
      "tactical radio",
      "frequency hopping",
      "encryption",
    ],
    canonicalPath: `/product/${productId}/`,
    ogImage: `${SITE_URL}${product.image}`,
  });
}

export function generateStaticParams() {
  return ProductItems.map((item) => ({
    id: item.id,
  }));
}

type ProductItemPageProps = {
  params: Promise<{ id: string }>
};

export default async function ProductItemPage({ params }: ProductItemPageProps) {

  const resolvedParams = await params;

  const product = ProductItems.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  const facts = productFacts[product.id];
  const family = familyOf(product.id);
  const usedIn = solutionsUsing(product.id);
  const others = ProductItems.filter((item) => item.id !== product.id);

  return (
    <main>
      <PageHero
        title={product.title}
        eyebrow={family}
        lead={product.subTitle}
        breadcrumbs={[
          { href: "/", text: "Home" },
          { href: "/products/", text: "Products" },
          { href: `/products/#${familyAnchor(family)}`, text: family },
          { text: product.title },
        ]}
        actions={
          <>
            <Link href="/contact/?form=demo" className="btn-primary">Request a quote <ArrowRight /></Link>
            <Link href="/products/#at-a-glance" className="btn-on-dark">Compare products</Link>
          </>
        }
        media={
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl">
            <Image src={product.image} alt={product.title} width={1374} height={916} priority sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
          </div>
        }
      />

      {facts && (
        <section aria-label="Key figures" className="border-b border-ink/10 bg-mist dark:border-line dark:bg-[#0A1A31]">
          <dl className={`container-x grid grid-cols-2 gap-px py-0 ${facts.highlights.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {facts.highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse py-6 pr-4">
                <dt className="mt-1 text-sm text-steel dark:text-slate-400">{h.label}</dt>
                <dd className="text-2xl font-bold text-ink sm:text-3xl dark:text-white">{h.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-20">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="overview">
            <h2 id="overview" className="text-2xl font-bold text-ink dark:text-white">Overview</h2>
            <p className="body-copy mt-4">{product.details}</p>
            <p className="body-copy mt-4">{product.description}</p>
          </section>

          <section aria-labelledby="features">
            <h2 id="features" className="text-2xl font-bold text-ink dark:text-white">{product.sectionTitle.replace(/:$/, "")}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-3 rounded-xl border border-ink/10 p-4 dark:border-line">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-brand-light/10 dark:text-brand-light"><Check width={14} height={14} /></span>
                  <span className="text-ink dark:text-slate-200">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {facts && (
            <section aria-labelledby="specifications">
              <h2 id="specifications" className="text-2xl font-bold text-ink dark:text-white">Specifications</h2>
              <div className="mt-5 overflow-hidden rounded-2xl border border-ink/10 dark:border-line">
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">{product.title} specifications</caption>
                  <tbody className="divide-y divide-ink/10 dark:divide-line">
                    {facts.specs.map((row) => (
                      <tr key={row.label} className="align-top">
                        <th scope="row" className="w-1/3 bg-mist px-5 py-3.5 font-medium text-steel sm:w-48 dark:bg-panel dark:text-slate-400">{row.label}</th>
                        <td className="px-5 py-3.5 text-ink dark:text-slate-200">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-steel dark:text-slate-400">Need frequency bands, encryption details or a datasheet? <Link href="/contact/?form=demo" className="font-medium text-brand underline-offset-4 hover:underline dark:text-brand-light">Request the full specification</Link>.</p>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <p className="text-lg font-semibold text-ink dark:text-white">Integrating {product.title}?</p>
            <p className="mt-2 text-sm leading-relaxed text-steel dark:text-slate-300">Tell us about your mission, range and environment. Our engineers will help you plan the deployment.</p>
            <Link href="/contact/?form=demo" className="btn-primary mt-5 w-full">Talk to an engineer</Link>
            <a href="mailto:contact@ethery.tech" className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm text-steel hover:text-ink dark:text-slate-300 dark:hover:text-white"><Mail /> contact@ethery.tech</a>
          </div>
          {usedIn.length > 0 && (
            <div className="card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-steel dark:text-slate-400">Used in</p>
              <ul className="mt-3 grid gap-1">
                {usedIn.map((s) => (
                  <li key={s.id}>
                    <Link href={`/solution/${s.id}/`} className="flex min-h-11 items-center justify-between gap-2 font-medium text-ink hover:text-brand dark:text-white dark:hover:text-brand-light">
                      {s.title} <ArrowRight width={16} height={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <section aria-labelledby="other-products" className="section surface-alt">
        <div className="container-x">
          <h2 id="other-products" className="h-section">Other Products</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <li key={item.id}>
                <ProductCard id={item.id} title={item.title} subTitle={item.subTitle} image={item.image} keySpec={productFacts[item.id]?.keySpec} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
