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
  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {LeadershipMembers.filter((m) => m.id !== exclude).map((m) => (
      <li key={m.id}>
        <Link href={`/leadership/${m.id}/`} className="card-link group flex h-full flex-col overflow-hidden">
          <div className="relative aspect-square bg-gradient-to-b from-mist to-[#E3EAF4] dark:from-[#0E2038] dark:to-[#0A1A31]">
            <Image src={m.image} alt={m.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain object-bottom" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <H className="text-lg font-semibold text-ink dark:text-white">{m.name}</H>
            <p className="mt-1 text-sm text-steel dark:text-slate-300">{m.role}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-brand dark:text-brand-light">View profile <ArrowRight width={16} height={16} /></span>
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

const Team = () => (
  <>
    <section className="section">
      <div className="container-x mx-auto max-w-3xl text-center">
        <p className="eyebrow">Our leadership</p>
        <h2 className="h-section mt-3">The Team Behind Next-Generation Communication</h2>
        <p className="lead mt-6">
          At Ethery Tech, we believe innovation starts with people. Our leadership team brings together engineers, strategists, and creative minds to build secure and reliable radio communication systems. We are driven by responsibility, precision, and innovation—ensuring the highest level of performance in every project.
        </p>
        <p className="lead mt-4">
          Our leaders shape the company’s direction with their expertise and vision, combining technical excellence with a trusted, partner-focused approach.
        </p>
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
