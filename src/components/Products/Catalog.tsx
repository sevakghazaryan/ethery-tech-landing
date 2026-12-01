import { ProductItems, ProductSections } from "@/app/api/data";
import { familyAnchor, productFacts } from "@/app/api/catalog";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Comparison from "./Comparison";
import { reveal } from "@/components/ui/reveal";

const byId = (id: string) => ProductItems.find((p) => p.id === id);

// Products page body: a family jump bar, an at-a-glance comparison table, and
// one section per product family with its products.
const Catalog = () => (
  <>
    <nav aria-label="Product families" className="sticky top-16 z-30 border-b border-ink/10 bg-white/95 backdrop-blur md:top-[72px] dark:border-line dark:bg-surface-dark/95">
      <ul className="container-x flex gap-2 overflow-x-auto py-3 text-sm [scrollbar-width:none]">
        <li><a href="#at-a-glance" className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full bg-ink px-4 font-medium text-white dark:bg-white dark:text-ink">At a glance</a></li>
        {ProductSections.map((s) => (
          <li key={s.title}>
            <a href={`#${familyAnchor(s.title)}`} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-ink/15 px-4 text-ink hover:border-ink/40 dark:border-white/20 dark:text-white">
              {s.title.trim()}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    <section id="at-a-glance" className="section scroll-mt-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="At a glance"
          title={<>Advanced Radio Communication Systems - <span className="text-brand dark:text-brand-light">Unified, Secure and Mission-Ready</span></>}
          intro="Next-generation radio communication systems connecting defense units, UAVs, industrial automation, and smart-utility networks. Our modular hardware and intelligent software deliver encrypted, long-range, and reliable data, voice and control links. Scalable, rugged, and easy to deploy - our systems form a complete platform for secure communication across any environment."
        />
        <Comparison />
      </div>
    </section>

    {/* All families share one tinted block so the comparison above stays separate. */}
    <div className="surface-alt">
    {ProductSections.map((section, i) => {
      const anchor = familyAnchor(section.title);
      const products = section.relatedProducts.map((r) => byId(r.link)).filter(Boolean) as typeof ProductItems;
      return (
        // One background with hairline dividers: seven alternating bands read as stripes.
        <section key={section.title} id={anchor} aria-labelledby={`${anchor}-title`} className="scroll-mt-36">
          <div className={`container-x grid items-start gap-6 py-12 md:py-16 lg:grid-cols-[1fr_1.25fr] lg:gap-12 ${i > 0 ? "border-t border-ink/10 dark:border-line" : ""}`}>
            <div {...reveal()} className="min-w-0 lg:sticky lg:top-40">
              <p className="eyebrow">{String(i + 1).padStart(2, "0")} / {String(ProductSections.length).padStart(2, "0")}</p>
              <h2 id={`${anchor}-title`} className="h-section mt-3">{section.title.trim()}</h2>
              <p className="body-copy mt-4">{section.description}</p>
            </div>
            <ul className={`grid gap-3 sm:gap-4 ${products.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {products.map((p, j) => (
                <li key={p.id} {...reveal(j + 1)}>
                  <ProductCard id={p.id} title={p.title} subTitle={p.subTitle} image={p.image} keySpec={productFacts[p.id]?.keySpec} layout={products.length > 1 ? "grid" : "row"} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    })}
    </div>
  </>
);

export default Catalog;
