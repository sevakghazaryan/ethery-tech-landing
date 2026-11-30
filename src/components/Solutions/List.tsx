import Image from "next/image";
import Link from "next/link";
import { SolutionsItems } from "@/app/api/data";
import { photoFocus } from "@/app/api/catalog";
import { ArrowRight } from "@/components/ui/Icons";

// Solutions overview: one row per mission area with its recommended products.
const List = () => (
  <section className="section">
    <div className="container-x">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="h-section">Flexible Communication, <span className="text-brand dark:text-brand-light">Designed for Your Mission</span></h2>
      </div>
      <ul className="mt-14 grid gap-6">
        {SolutionsItems.map((s, i) => (
          <li key={s.id} className="card overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className={`photo-tone relative min-h-[240px] overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.image} alt={s.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover ${photoFocus[s.id] ?? ""}`} />
              </div>
              <div className="flex flex-col p-6 sm:p-10">
                <h3 className="text-2xl font-bold text-ink dark:text-white">{s.title}</h3>
                <p className="body-copy mt-4">{s.details}</p>
                {s.relatedProducts?.length ? (
                  <div className="mt-6">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-steel dark:text-slate-400">Related Products</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.relatedProducts.map((rp) => (
                        <li key={rp.link}>
                          <Link href={`/product/${rp.link}/`} className="inline-flex min-h-10 items-center rounded-full border border-ink/15 px-4 text-sm font-medium text-ink hover:border-brand hover:text-brand dark:border-white/20 dark:text-white dark:hover:border-brand-light dark:hover:text-brand-light">
                            {rp.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <Link href={`/solution/${s.id}/`} aria-label={`Explore ${s.title}`} className="btn-secondary mt-8 self-start">
                  Explore <ArrowRight />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default List;
