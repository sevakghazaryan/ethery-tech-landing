import Link from "next/link";
import { ProductItems } from "@/app/api/data";
import { productFacts } from "@/app/api/catalog";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/Icons";
import { reveal } from "@/components/ui/reveal";

// All eight products in a grid (replaces the carousel that hid five of them).
const Products = () => (
  <section className="section surface-alt">
    <div className="container-x">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Products"
          title={<>Reliable Radio Communication — <span className="text-brand dark:text-brand-light">Tailored for Every Mission and Industry</span></>}
          intro="We design and manufacture high-performance radio systems for defense, UAVs, and industrial automation. Each device is customizable, easy to integrate, and optimized for secure, real-time data, audio, and video transmission. Simple to deploy. Ready to scale."
        />
        <Link href="/products/" className="btn-secondary shrink-0">Compare all products <ArrowRight /></Link>
      </div>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {ProductItems.map((p, i) => (
          <li key={p.id} {...reveal(i % 4)}>
            <ProductCard id={p.id} title={p.title} subTitle={p.subTitle} image={p.image} keySpec={productFacts[p.id]?.keySpec} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Products;
