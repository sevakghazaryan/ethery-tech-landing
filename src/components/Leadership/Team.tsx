import Image from "next/image";
import Link from "next/link";
import { LeadershipMembers } from "@/app/api/data";
import { ArrowRight } from "@/components/ui/Icons";

interface TeamProps {
  /** Hide one member (used on profile pages for "Other Leaders"). */
  exclude?: string;
  headingTag?: "h3" | "h4";
}

// Leadership cards: photo, name, role, link to the profile.
export const TeamGrid = ({ exclude, headingTag: H = "h3" }: TeamProps) => (
  <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
    {LeadershipMembers.filter((m) => m.id !== exclude).map((m) => (
      <li key={m.id}>
        <Link href={`/leadership/${m.id}/`} className="card-link group flex h-full flex-col overflow-hidden">
          <div className="relative aspect-square bg-gradient-to-b from-mist to-[#E3EAF4] dark:from-panel dark:to-surface-alt-dark">
            <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain object-bottom" />
          </div>
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <H className="text-base font-semibold sm:text-lg text-ink dark:text-white">{m.name}</H>
            <p className="mt-1 text-sm text-steel dark:text-slate-300">{m.role}</p>
            <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-2 text-sm font-medium text-brand dark:text-brand-light">View profile <ArrowRight width={16} height={16} /></span>
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

const Team = () => (
  <>
    <section className="section">
      <div className="container-x">
        <div className="max-w-3xl">
        <h2 className="h-section">The Team Behind <span className="whitespace-nowrap">Next-Generation</span> Communication</h2>
        <p className="lead mt-6">
          At Ethery Tech, we believe innovation starts with people. Our leadership team brings together engineers, strategists, and creative minds to build secure and reliable radio communication systems. We are driven by responsibility, precision, and innovation—ensuring the highest level of performance in every project.
        </p>
        <p className="lead mt-4">
          Our leaders shape the company’s direction with their expertise and vision, combining technical excellence with a trusted, partner-focused approach.
        </p>
        </div>
      </div>
    </section>
    <section id="team" className="section surface-alt">
      <div className="container-x">
        <h2 className="h-section">Meet Our Team</h2>
        <div className="mt-10"><TeamGrid /></div>
      </div>
    </section>
  </>
);

export default Team;
