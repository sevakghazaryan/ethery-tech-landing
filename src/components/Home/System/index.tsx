import { aboutPerks } from "@/app/api/data";
import { productFacts } from "@/app/api/catalog";
import SectionHeading from "@/components/ui/SectionHeading";
import { Chip, Pulse, Shield } from "@/components/ui/Icons";
import { reveal } from "@/components/ui/reveal";
import Network, { type LegData } from "./Network";

// "How it fits together": the products shown as one network instead of a list.
// Every range is read from the product data (the figures the product pages
// show), so this diagram cannot drift from the specifications.
// Looked up by label, so reordering a product's highlights cannot put the wrong figure here.
const fact = (id: string, label: string) => {
  const f = productFacts[id]?.highlights.find((h) => h.label === label);
  if (!f) throw new Error(`System figure missing: ${id} "${label}"`);
  return f;
};

const legs: LegData[] = [
  {
    key: "handheld",
    title: "Handheld to base station",
    fact: fact("et-net-100", "handheld–base"),
    products: [{ name: "Et Net 100", id: "et-net-100" }, { name: "Et Net 200", id: "et-net-200" }],
  },
  {
    key: "base",
    title: "Base station to base station or endpoint",
    fact: fact("et-net-100", "base–base / endpoint"),
    products: [{ name: "Et Net 100", id: "et-net-100" }, { name: "Et Net 200", id: "et-net-200" }],
  },
  {
    key: "bridge",
    title: "Repeater past line-of-sight limits",
    fact: fact("et-bridge-100", "network coverage extension"),
    products: [{ name: "Et Bridge 100", id: "et-bridge-100" }],
  },
  {
    key: "air",
    title: "UAV telemetry, control and payload data",
    fact: fact("et-air-100", "coverage"),
    products: [{ name: "Et Air 100", id: "et-air-100" }],
  },
];

const icons = [Shield, Pulse, Chip];

const System = () => (
  <section className="section">
    <div className="container-x">
      <SectionHeading
        eyebrow="How it fits together"
        title={<>One network, <span className="text-brand dark:text-brand-light">from the field to the air</span></>}
        intro="Endpoints, base stations, handheld devices and a software suite work as one system, extended by repeaters and UAV radio modules. Frequency hopping and encryption provide resilience against interference and protect critical data."
      />

      <Network legs={legs} />

      {/* The company's key highlights, as a compact row rather than a separate section. */}
      <ul className="mt-10 grid gap-6 border-t border-ink/10 pt-8 sm:mt-14 sm:gap-8 sm:pt-10 md:grid-cols-3 md:gap-10 dark:border-line">
        {aboutPerks.map((perk, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={perk.title} {...reveal(i)} className="flex gap-4 md:flex-col md:gap-3 lg:flex-row lg:gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand dark:bg-brand-light/10 dark:text-brand-light"><Icon /></span>
              <div>
                <h3 className="text-lg font-semibold text-ink dark:text-white">{perk.title}</h3>
                <p className="mt-1 leading-relaxed text-steel dark:text-slate-300">{perk.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default System;
