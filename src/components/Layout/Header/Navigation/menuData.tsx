import { ProductItems, SolutionsItems } from "@/app/api/data";

export type NavItem = { label: string; href: string; hint?: string };
export type NavGroup = {
  label: string;
  /** Overview page for the group (also used for plain links without items). */
  href?: string;
  overviewLabel?: string;
  items: NavItem[];
  wide?: boolean;
};

// Two ways into the catalogue: by product family and by mission.
export const navGroups: NavGroup[] = [
  {
    label: "Products",
    href: "/products/",
    overviewLabel: "All products",
    wide: true,
    items: ProductItems.map((p) => ({ label: p.title, href: `/product/${p.id}/`, hint: p.subTitle })),
  },
  {
    label: "Solutions",
    href: "/solutions/",
    overviewLabel: "All solutions",
    items: SolutionsItems.map((s) => ({ label: s.title, href: `/solution/${s.id}/` })),
  },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "/about/" },
      { label: "Leadership", href: "/leadership/" },
      { label: "Careers", href: "/careers/" },
    ],
  },
  { label: "Contact Us", href: "/contact/", items: [] },
];
