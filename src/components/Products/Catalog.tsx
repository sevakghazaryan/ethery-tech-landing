import Link from "next/link";
import { ProductItems, ProductSections } from "@/app/api/data";
import { familyAnchor, productFacts } from "@/app/api/catalog";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";

const byId = (id: string) => ProductItems.find((p) => p.id === id);

// Products page body: a family jump bar, an at-a-glance comparison table, and
// one section per product family with its products.
const Catalog = () => (
  <>
    <nav aria-label="Product families" className="sticky top-16 z-30 border-b border-ink/10 bg-white/95 backdrop-blur md:top-[72px] dark:border-line dark:bg-[#08162B]/95">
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

    <section id="at-a-glance" className="section scroll-mt-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="At a glance"
          title={<>Advanced Radio Communication Systems - <span className="text-brand dark:text-brand-light">Unified, Secure and Mission-Ready</span></>}
          intro="Next-generation radio communication systems connecting defense units, UAVs, industrial automation, and smart-utility networks. Our modular hardware and intelligent software deliver encrypted, long-range, and reliable data, voice and control links. Scalable, rugged, and easy to deploy - our systems form a complete platform for secure communication across any environment."
        />
        {/* Phones: one card per product, collapsed by default to keep the page short */}
        <details className="group mt-8 md:hidden">
          <summary className="btn-secondary w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Compare all {ProductItems.length} products</span>
            <span className="hidden group-open:inline">Hide comparison</span>
          </summary>
        <ul className="mt-4 grid gap-3">
          {ProductItems.map((p) => {
            const f = productFacts[p.id];
            return (
              <li key={p.id} className="card p-4">
                <Link href={`/product/${p.id}/`} className="inline-block py-1 font-semibold text-brand dark:text-brand-light">{p.title}</Link>
                <p className="text-sm text-steel dark:text-slate-400">{p.subTitle}</p>
                <dl className="mt-3 grid grid-cols-[96px_1fr] gap-x-3 gap-y-1.5 text-sm">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel dark:text-slate-400">Range</dt>
                  <dd className="text-ink dark:text-slate-200">{f?.range ?? "—"}</dd>
                  {f?.dataRate && f.dataRate !== "—" && (
                    <>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel dark:text-slate-400">Data rate</dt>
                      <dd className="text-ink dark:text-slate-200">{f.dataRate}</dd>
                    </>
                  )}
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel dark:text-slate-400">Mode</dt>
                  <dd className="text-ink dark:text-slate-200">{f?.mode}</dd>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel dark:text-slate-400">Built for</dt>
                  <dd className="text-ink dark:text-slate-200">{f?.builtFor}</dd>
                </dl>
              </li>
            );
          })}
        </ul>
        </details>
        {/* Tablet and up: comparison table */}
        <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-ink/10 md:block dark:border-line">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Comparison of Ethery Tech products</caption>
            <thead className="bg-mist font-mono text-[11px] uppercase tracking-[0.12em] text-steel dark:bg-panel dark:text-slate-400">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-medium">Product</th>
                <th scope="col" className="px-5 py-3.5 font-medium">Range / data rate</th>
                <th scope="col" className="px-5 py-3.5 font-medium">Operating mode</th>
                <th scope="col" className="px-5 py-3.5 font-medium">Built for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10 dark:divide-line">
              {ProductItems.map((p) => {
                const f = productFacts[p.id];
                return (
                  <tr key={p.id} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold">
                      <Link href={`/product/${p.id}/`} className="inline-block py-1 text-brand hover:underline dark:text-brand-light">{p.title}</Link>
                      <span className="block text-sm font-normal text-steel dark:text-slate-400">{p.subTitle}</span>
                    </th>
                    <td className="px-5 py-4 text-ink dark:text-slate-200">
                      {f?.range ?? "—"}
                      {f?.dataRate && f.dataRate !== "—" && <span className="mt-1 block text-sm text-steel dark:text-slate-400">{f.dataRate}</span>}
                    </td>
                    <td className="px-5 py-4 text-ink dark:text-slate-200">{f?.mode}</td>
                    <td className="px-5 py-4 text-steel dark:text-slate-300">{f?.builtFor}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-steel dark:text-slate-400">All values are taken from each product’s published features. “—” means not specified.</p>
      </div>
    </section>

    {ProductSections.map((section, i) => {
      const anchor = familyAnchor(section.title);
      const products = section.relatedProducts.map((r) => byId(r.link)).filter(Boolean) as typeof ProductItems;
      return (
        <section key={section.title} id={anchor} aria-labelledby={`${anchor}-title`} className={`section scroll-mt-32 ${i % 2 === 0 ? "surface-alt" : ""}`}>
          <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
            <div className="min-w-0 lg:sticky lg:top-40">
              <h2 id={`${anchor}-title`} className="h-section">{section.title.trim()}</h2>
              <p className="body-copy mt-4">{section.description}</p>
            </div>
            <ul className={`grid gap-4 ${products.length > 1 ? "sm:grid-cols-2" : "sm:max-w-md"}`}>
              {products.map((p) => (
                <li key={p.id}>
                  <ProductCard id={p.id} title={p.title} subTitle={p.subTitle} image={p.image} keySpec={productFacts[p.id]?.keySpec} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    })}
  </>
);

export default Catalog;
