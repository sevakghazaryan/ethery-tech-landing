
import { LeadershipMembers } from "@/app/api/data";
import Image from "next/image";
import HeroSub from "@/components/SharedComponents/HeroSub";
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

const breadcrumbLinks = [
  { href: "/", text: "Home" },
  { href: "/leadership", text: "Leadership" },
];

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
      <main className="p-10 text-center text-red-600">
        <h1 className="text-2xl font-bold">Leader not found</h1>
        <Link href="/leadership" className="mt-4 inline-block text-blue-600 underline">
          ← Back to Leadership
        </Link>
      </main>
    );
  }

  return (
    <main className="dark:bg-darkmode overflow-x-hidden pb-14">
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
      <HeroSub
        title={"Leadership Team"}
        description="Explore our innovative product lineup designed to meet your needs"
        breadcrumbLinks={breadcrumbLinks}
        isBrodcurb={false}
        titleTag="p"
      />
      {/* Hero Section */}
      <section className="bg-gray-50 dark:bg-darkmode px-4 py-10 md:py-16">
        <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md">
          <h1 className="text-3xl md:text-4xl font-bold text-midnight_text dark:text-white">
            {member.name}
          </h1>
          <h2 className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-2">
            {member.role}
          </h2>
        </div>
      </section>

      <div className="py-10" />
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          <div className="w-full lg:w-4/12 order-1 lg:order-1">
            <div className="overflow-hidden rounded-3xl shadow-md">
              <Image
                src={member.image}
                alt={member.name}
                width={600}
                height={400}
                quality={100}
                className="h-auto w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-8/12 order-2 lg:order-2">
            <article className="prose dark:prose-invert max-w-none space-y-0">
              {member.bio.map((paragraph, index) => (
                <p 
                  key={index} 
                  className="text-18 leading-normal text-muted dark:text-white dark:text-opacity-70 text-start"
                >
                  {paragraph}
                </p>
              ))}
            </article>
          </div>
        </div>

        {/* Other Leaders: links every leadership profile to the others so
            each one is reachable from more than the /leadership/ index. */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-4 text-midnight_text dark:text-white">
            Other Leaders
          </h2>

          <ul className="flex flex-col gap-2">
            {LeadershipMembers.filter((m) => m.id !== member.id).map((m) => (
              <li key={m.id} className="text-16 leading-normal pb-2">
                <Link
                  href={`/leadership/${m.id}/`}
                  className="text-primary hover:underline"
                >
                  {m.name}
                </Link>
                <span className="text-muted dark:text-white dark:text-opacity-70"> – {m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="py-10" />
    </main>
  );
}
