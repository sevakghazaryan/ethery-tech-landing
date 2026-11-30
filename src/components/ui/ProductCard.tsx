import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";

interface ProductCardProps {
  id: string;
  title: string;
  subTitle: string;
  image: string;
  keySpec?: string;
  headingTag?: "h3" | "h4";
}

// Product tile: photo, name, one distinguishing spec, and a link to the specs.
const ProductCard = ({ id, title, subTitle, image, keySpec, headingTag: H = "h3" }: ProductCardProps) => (
  <Link href={`/product/${id}/`} className="card-link group flex h-full flex-col overflow-hidden">
    <div className="relative aspect-[4/3] overflow-hidden bg-mist dark:bg-[#0A1A31]">
      <Image src={image} alt={title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transform-none" />
    </div>
    <div className="flex flex-1 flex-col gap-2 p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <H className="text-lg font-semibold text-ink dark:text-white">{title}</H>
        {keySpec && <span className="spec-chip">{keySpec}</span>}
      </div>
      <p className="text-sm leading-relaxed text-steel dark:text-slate-300">{subTitle}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-brand dark:text-brand-light">
        View specs <ArrowRight width={16} height={16} />
      </span>
    </div>
  </Link>
);

export default ProductCard;
