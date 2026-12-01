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
  /**
   * "grid" (default): a photo card from 640 px up and a compact row on phones,
   * so long product lists stay short. "row": a horizontal card at every width,
   * for a list that holds a single product.
   */
  layout?: "grid" | "row";
}

// Product card: photo, name, the product's own subtitle and one key fact.
const ProductCard = ({ id, title, subTitle, image, keySpec, headingTag: H = "h3", layout = "grid" }: ProductCardProps) => {
  const row = layout === "row";
  return (
    <Link href={`/product/${id}/`} className={`card-link group flex h-full overflow-hidden ${row ? "flex-row" : "flex-row sm:flex-col"}`}>
      <div
        className={`relative shrink-0 overflow-hidden bg-mist dark:bg-surface-alt-dark ${
          row ? "min-h-28 w-28 sm:min-h-44 sm:w-2/5" : "min-h-28 w-28 sm:aspect-[4/3] sm:min-h-0 sm:w-full"
        }`}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes={row ? "(min-width: 640px) 320px, 112px" : "(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px"}
          className="object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-3 sm:justify-start sm:gap-2 sm:p-5">
        <H className="text-base font-semibold text-ink sm:text-lg dark:text-white">{title}</H>
        <p className="text-[13px] leading-snug text-steel sm:text-sm sm:leading-relaxed dark:text-slate-300">{subTitle}</p>
        {keySpec && <span className="spec-chip self-start">{keySpec}</span>}
        <span className="mt-auto hidden min-h-11 items-center gap-1.5 pt-1 text-sm font-medium text-brand sm:inline-flex dark:text-brand-light">
          View product <ArrowRight width={16} height={16} />
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
