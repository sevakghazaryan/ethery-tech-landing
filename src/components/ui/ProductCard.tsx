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

// Product card: photo, name, the product's own subtitle and one key fact.
const ProductCard = ({ id, title, subTitle, image, keySpec, headingTag: H = "h3" }: ProductCardProps) => {
  return (
    <Link href={`/product/${id}/`} className="card-link group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist dark:bg-[#0A1A31]">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transform-none" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
        <H className="text-base font-semibold text-ink sm:text-lg dark:text-white">{title}</H>
        <p className="text-[13px] leading-snug text-steel sm:text-sm sm:leading-relaxed dark:text-slate-300">{subTitle}</p>
        {keySpec && <span className="spec-chip self-start">{keySpec}</span>}
        <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-1 text-sm font-medium text-brand dark:text-brand-light">
          View product <ArrowRight width={16} height={16} />
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
