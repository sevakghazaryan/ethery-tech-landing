
import { LeadershipMembers } from "@/app/api/data";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import { TeamGrid } from "@/components/Leadership/Team";
import { generateSEOMetadata, SITE_NAME, SITE_URL } from "@/utils/seo";
import Link from "next/link";
import StructuredData from "@/components/Common/StructuredData";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const member = LeadershipMembers.find((m) => m.id === id);

  if (!member) {
    return {
      title: "Leader Not Found | Ethery Tech",
      description: "The requested leader could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return generateSEOMetadata({
    title: `Ethery Tech | ${member.name}`,
    description: `${member.name}, ${member.role} at Ethery Tech. ${member.bio[0]}`,
    keywords: [
      member.name,
      member.role,
      "ethery tech leadership",
      "radio engineering expert",
    ],
    canonicalPath: `/leadership/${id}/`,
    ogImage: `${SITE_URL}${member.image}`,
  });
}

export function generateStaticParams() {
  return LeadershipMembers.map((member) => ({
    id: member.id,
  }));
}

type LeadershipPageProps = {
  params: Promise<{ id: string }>;
};

export default async function LeadershipPage({ params }: LeadershipPageProps) {

  /**
   * 
   * Leader Ship Page Hooks.
   */


	const resolvedParams = await params;

  const member = LeadershipMembers.find((m) => m.id === resolvedParams.id);

  if (!member) {
    return (
      <main id="main" tabIndex={-1} className="p-10 text-center text-red-600 focus:outline-none">
        <h1 className="text-2xl font-bold">Leader not found</h1>
        <Link href="/leadership" className="mt-4 inline-block text-brand underline dark:text-brand-light">
          ← Back to Leadership
        </Link>
      </main>
    );
  }

  return (
    <main id="main" tabIndex={-1} className="focus:outline-none">
      <StructuredData
        type="person"
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: member.name,
          jobTitle: member.role,
          description: member.bio.join(" "),
          image: `${SITE_URL}${member.image}`,
          url: `${SITE_URL}/leadership/${member.id}/`,
          worksFor: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />
      <PageHero
        title={member.name}
        eyebrow="Leadership Team"
        lead={member.role}
        breadcrumbs={[
          { href: "/", text: "Home" },
          { href: "/leadership/", text: "Leadership" },
          { text: member.name },
        ]}
        media={
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-panel to-night">
            <Image src={member.image} alt={member.name} fill priority sizes="384px" className="object-contain object-bottom" />
          </div>
        }
      />

      <section className="section">
        <div className="container-x">
          <div className="max-w-3xl space-y-5">
            <h2 className="text-2xl font-bold text-ink dark:text-white">About {member.name.split(" ")[0]}</h2>
            {member.bio.map((paragraph, index) => (
              <p key={index} className="body-copy">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Other Leaders: links every leadership profile to the others so
          each one is reachable from more than the /leadership/ index. */}
      <section className="section surface-alt">
        <div className="container-x">
          <h2 className="h-section">Other Leaders</h2>
          <div className="mt-10"><TeamGrid exclude={member.id} /></div>
        </div>
      </section>
    </main>
  );
}
