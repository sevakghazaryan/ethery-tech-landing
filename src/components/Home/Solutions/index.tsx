import Image from "next/image";
import Link from "next/link";
import { SolutionsItems } from "@/app/api/data";
import { photoFocus, summaryOf } from "@/app/api/catalog";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/Icons";
import { reveal } from "@/components/ui/reveal";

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
          <li key={s.id} {...reveal(i)} className={i === 0 ? "md:col-span-2 lg:row-span-2" : ""}>
            {/* Phones: shorter supporting tiles keep five missions to about one and a half screens. */}
            <Link href={`/solution/${s.id}/`} className={`group relative block h-full overflow-hidden rounded-2xl bg-night ${i === 0 ? "min-h-[280px]" : "min-h-[164px] md:min-h-[240px]"}`}>
              <div className="photo-tone absolute inset-0">
                <Image src={s.image} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"} className={`object-cover transition duration-500 group-hover:scale-[1.02] motion-reduce:transform-none ${photoFocus[s.id] ?? ""}`} />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <h3 className={`font-semibold ${i === 0 ? "text-2xl" : "text-lg"}`}>{s.title}</h3>
                {i === 0 && <p className="mt-1 hidden max-w-md text-sm md:block leading-relaxed text-white/75">{summaryOf(s)}</p>}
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
