import {SolutionsItems} from "@/app/api/data";
import Image from "next/image";
import Link from "next/link";
import type {Metadata} from "next";
import {generateSEOMetadata, SITE_URL} from "@/utils/seo";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import CtaBand from "@/components/ui/CtaBand";
import RadioBlueprint from "@/components/ui/RadioBlueprint";
import { ArrowRight } from "@/components/ui/Icons";
import { photoFocus, productFacts } from "@/app/api/catalog";
import { ProductItems } from "@/app/api/data";
import {notFound} from "next/navigation";

const titles: Record<string, { title: string; description: string }> = {
    "defense-military": {
        title: "Ethery Tech | Defense & Military Solutions",
        description:
            "Rugged, encrypted radios for tactical comms: frequency hopping, long-range, low-latency links for soldiers, vehicles, UAVs, and base stations.",
    },
    "uav-drone": {
        title: "Ethery Tech | UAV & Drone Solutions",
        description:
            "High-bandwidth, low-latency links for UAV control, telemetry, and data. Compact modules offer frequency agility and dependable long-range connectivity.",
    },
    "industrial-automation": {
        title: "Ethery Tech | Industrial Automation Solutions",
        description:
            "Reliable radio modules for industrial automation: robust performance in noisy environments, SCADA/PLC integration, high availability, and rugged design.",
    },
    "energy-utilities": {
        title: "Ethery Tech | Energy & Utilities Solutions",
        description:
            "Low-power, scalable communications for utilities and smart metering. Secure data collection, extended battery life, and reliable grid-wide connectivity.",
    },
    "oem-solutions": {
        title: "Ethery Tech | OEM Solutions",
        description:
            "Custom radio modules and OEM solutions tailored to your specs: multi-band support, rapid prototyping, and end-to-end development from design to deployment.",
    },
};


export function generateStaticParams() {
  return SolutionsItems.map((item) => ({
    id: item.id,
  }));
}

type SolutionPageProps = {
    params: Promise<{ id: string }>
};

export async function generateMetadata({
                                           params,
                                       }: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const {id} = await params;
    const meta = titles[id];
    const solution = SolutionsItems.find((s) => s.id === id);

    if (!meta || !solution) {
        return {
            title: "Ethery Tech | Solution Not Found",
            description: "The requested solution could not be found.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    return generateSEOMetadata({
        title: meta.title,
        description: meta.description,
        keywords: [
            solution.title,
            "radio communication solutions",
            "wireless solutions",
            "secure communication",
        ],
        canonicalPath: `/solution/${id}/`,
        ogImage: `${SITE_URL}${solution.image}`,
    });
}


export default async function SolutionItemPage({params}: SolutionPageProps) {
    const resolvedParams = await params;

    const product = SolutionsItems.find((p) => p.id === resolvedParams.id);

    if (!product) {
        notFound();
    }

    const related = (product.relatedProducts ?? [])
        .map((rp) => ProductItems.find((p) => p.id === rp.link))
        .filter(Boolean) as typeof ProductItems;

    return (
        <main id="main" tabIndex={-1} className="focus:outline-none">
            <PageHero
                title={product.title}
                breadcrumbs={[
                    {href: "/", text: "Home"},
                    {href: "/solutions/", text: "Solutions"},
                    {text: product.title},
                ]}
                actions={
                    <>
                        <Link href="/contact/?form=demo" className="btn-primary">Request demo <ArrowRight/></Link>
                        {related.length > 0 && <a href="#products" className="btn-on-dark">Related Products</a>}
                    </>
                }
                media={
                    <div className="photo-tone relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
                        <Image src={product.image} alt={product.title} fill priority sizes="(min-width: 1024px) 560px, 100vw" className={`object-cover ${photoFocus[product.id] ?? ""}`}/>
                    </div>
                }
            />

            <div className="container-x grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-20">
                <div className="min-w-0 space-y-12">
                    <section aria-labelledby="overview">
                        <h2 id="overview" className="text-2xl font-bold text-ink dark:text-white">Overview</h2>
                        <p className="body-copy mt-4">{product.details}</p>
                        <p className="body-copy mt-4">{product.description}</p>
                    </section>

                    {product.priorities && product.priorities.length > 0 && (
                        <section aria-labelledby="priorities">
                            <h2 id="priorities" className="text-2xl font-bold text-ink dark:text-white">
                                {product.sectionTitle ?? "Key priorities"}
                            </h2>
                            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                                {product.priorities.map((priority) => (
                                    // One sentence, as on the original site: most items continue the
                                    // title ("Low-latency links" + "for real-time command and control.").
                                    <li key={priority.title} className="card p-5 text-[15px] leading-relaxed text-steel sm:[&:last-child:nth-child(odd)]:col-span-2 dark:text-slate-300">
                                        <strong className="font-semibold text-ink dark:text-white">{priority.title.trim()}:</strong>{" "}
                                        {priority.text.trim()}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {product.extraDescription && <p className="body-copy">{product.extraDescription}</p>}
                </div>

                <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
                    <div className="card p-6">
                        <p className="text-lg font-semibold text-ink dark:text-white">Request demo</p>
                        <p className="mt-2 text-sm leading-relaxed text-steel dark:text-slate-300">Discover how our radio systems can support your mission. Schedule a personalized demo with our team.</p>
                        <Link href="/contact/?form=demo" className="btn-primary mt-5 w-full">Request Now</Link>
                    </div>
                    <nav aria-label="Other solutions" className="card p-6">
                        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-steel dark:text-slate-400">Other Solutions</h2>
                        <ul className="mt-3 grid gap-1">
                            {SolutionsItems.filter((item) => item.id !== product.id).map((item) => (
                                <li key={item.id}>
                                    <Link href={`/solution/${item.id}/`} className="flex min-h-11 items-center justify-between gap-2 font-medium text-ink hover:text-brand dark:text-white dark:hover:text-brand-light">
                                        {item.title} <ArrowRight width={16} height={16}/>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>
            </div>

            {related.length > 0 && (
                <section id="products" aria-labelledby="related-title" className="section surface-alt scroll-mt-24">
                    <div className="container-x">
                        <h2 id="related-title" className="h-section">Related Products</h2>
                        <ul className={`mt-10 grid gap-3 sm:gap-5 ${related.length === 1 ? "max-w-2xl" : `sm:grid-cols-2 ${related.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}`}>
                            {related.map((item) => (
                                <li key={item.id}>
                                    <ProductCard id={item.id} title={item.title} subTitle={item.subTitle} image={item.image} keySpec={productFacts[item.id]?.keySpec} layout={related.length === 1 ? "row" : "grid"}/>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* The Et DMR 100 drawing only where it is one of the solution's products (today: Defense & Military). */}
            <CtaBand media={product.relatedProducts?.some((p) => p.link === "et-dmr-100") ? <RadioBlueprint /> : undefined} />
        </main>
    );
}
