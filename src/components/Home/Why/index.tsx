import { aboutPerks } from "@/app/api/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { Chip, Pulse, Shield } from "@/components/ui/Icons";

const icons = [Shield, Pulse, Chip];

// Three pillars, taken from the company's key highlights.
const Why = () => (
  <section className="section pb-0">
    <div className="container-x">
      <SectionHeading eyebrow="Why Ethery" title="Built for critical operations" />
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {aboutPerks.map((perk, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={perk.title} className="card p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand dark:bg-brand-light/10 dark:text-brand-light"><Icon /></span>
              <h3 className="mt-5 text-xl font-semibold text-ink dark:text-white">{perk.title}</h3>
              <p className="mt-2 leading-relaxed text-steel dark:text-slate-300">{perk.text}</p>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Why;
