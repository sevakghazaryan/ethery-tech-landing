import Image from "next/image";
import Link from "next/link";
import { careersPerks } from "@/app/api/data";
import { ArrowRight, Check } from "@/components/ui/Icons";

const Join = () => (
  <section className="section">
    <div className="container-x grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="min-w-0">
        <p className="eyebrow">Life at Ethery</p>
        <h2 className="h-section mt-3">We Grow People, <span className="text-brand dark:text-brand-light">Not Just Teams</span></h2>
        <p className="mt-6 text-lg font-semibold text-ink dark:text-white">Open to learners, dreamers, and builders - no matter your background.</p>
        <p className="body-copy mt-4">
          At <b className="font-semibold text-ink dark:text-white">Ethery Tech</b>, we believe that talent is not only found - it&apos;s nurtured. Whether you&apos;re an engineer, a student, or someone with zero technical experience but endless curiosity, we&apos;re here to help you grow, contribute, and thrive.
        </p>
        <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-steel dark:text-slate-400">Key values</h3>
        <ul className="mt-4 grid gap-4">
          {careersPerks.map((perk) => (
            <li key={perk.title} className="flex gap-4 rounded-xl border border-ink/10 p-5 dark:border-line">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-brand-light/10 dark:text-brand-light"><Check /></span>
              <span>
                <span className="block font-semibold text-ink dark:text-white">{perk.title}</span>
                <span className="mt-1 block leading-relaxed text-steel dark:text-slate-300">{perk.text.trim()}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-start gap-3">
          <Link href="/contact/?form=careers" className="btn-primary">Join Us <ArrowRight /></Link>
          <p className="text-steel dark:text-slate-300">Let&apos;s build something meaningful together.</p>
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl border border-ink/10 dark:border-line">
        <Image src="/images/careers/careers.webp" alt="Join Ethery Tech team - career opportunities in radio communication technology" width={1120} height={1671} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full" />
      </div>
    </div>
  </section>
);

export default Join;
