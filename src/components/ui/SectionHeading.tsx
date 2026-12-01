import type { ReactNode } from "react";
import { reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h2" | "h3";
  id?: string;
}

const SectionHeading = ({ eyebrow, title, intro, align = "left", as: Tag = "h2", id }: SectionHeadingProps) => (
  <div {...reveal()} className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <Tag id={id} className={`h-section ${eyebrow ? "mt-3" : ""}`}>{title}</Tag>
    {intro && <div className="lead mt-4">{intro}</div>}
  </div>
);

export default SectionHeading;
