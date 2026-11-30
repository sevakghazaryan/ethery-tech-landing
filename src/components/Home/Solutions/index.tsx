import Image from "next/image";
import Link from "next/link";
import { SolutionsItems } from "@/app/api/data";
import { solutionLine, solutionTag } from "@/app/api/catalog";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/Icons";

// Mission grid: one large tile for defense, four supporting tiles.
const Solutions = () => (
  <section className="section">
    <div className="container-x">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Solutions"
          title={<>Flexible Communication, <span className="text-brand dark:text-brand-light">Designed for Your Mission</span></>}
          intro="From airborne systems to fixed infrastructure-take control of how and where you connect."
        />
        <Link href="/solutions/" className="btn-secondary shrink-0">All solutions <ArrowRight /></Link>
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {SolutionsItems.map((s, i) => (
          <li key={s.id} className={i === 0 ? "md:col-span-2 lg:row-span-2" : ""}>
            <Link href={`/solution/${s.id}/`} className="group relative block h-full min-h-[240px] overflow-hidden rounded-2xl bg-night">
              <Image src={s.image} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"} className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-90 motion-reduce:transform-none" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/75 to-night/10" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-light">{solutionTag[s.id]}</p>
                <h3 className={`mt-2 font-semibold ${i === 0 ? "text-2xl" : "text-lg"}`}>{s.title}</h3>
                <p className={`mt-1 text-sm leading-relaxed text-white/75 ${i === 0 ? "max-w-md" : "line-clamp-2"}`}>{solutionLine[s.id]}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-light">Explore <ArrowRight width={16} height={16} /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Solutions;
