import Image from "next/image";
import Link from "next/link";
import { aboutPerks } from "@/app/api/data";
import { ArrowRight, Chip, Pulse, Shield } from "@/components/ui/Icons";

const icons = [Shield, Pulse, Chip];

const Story = () => (
  <>
    <section className="section">
      <div className="container-x grid items-start gap-12 lg:grid-cols-2">
        <div className="min-w-0">
          <p className="eyebrow">Our story</p>
          <h2 className="h-section mt-3">Solving <span className="text-brand dark:text-brand-light">for Safer</span></h2>
          <p className="body-copy mt-6">
            At <b className="font-semibold text-ink dark:text-white">Ethery Tech</b>, our name speaks to our mission. Inspired by the Armenian word <b className="font-semibold text-ink dark:text-white">«եթեր» (yeter)</b>-meaning &quot;in air&quot; or &quot;ether&quot;-we capture the idea of boundless, invisible networks that connect people, devices and possibilities. &quot;Ethery&quot; represents the seamless flow of communication that travels through the air, overcoming barriers and bringing the world closer together. We&apos;re committed to delivering innovative, secure technologies that keep you connected-anywhere, anytime. With <b className="font-semibold text-ink dark:text-white">Ethery Tech</b>, the invisible becomes possible and connection knows no limits.
          </p>
          <p className="body-copy mt-5">
            At <b className="font-semibold text-ink dark:text-white">Ethery Tech</b>, safety means more than encryption or signal strength - it&apos;s about{" "}
            <b className="font-semibold text-ink dark:text-white">reliability under pressure, clarity in the field</b>, and{" "}
            <b className="font-semibold text-ink dark:text-white">control over every transmission.</b> Our radio communication systems are engineered to keep people, processes, and missions safe - no matter the environment.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-ink/10 dark:border-line">
          <Image src="/images/about/about.webp" alt="About Ethery Tech - radio communication technology company" width={1336} height={1336} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
        </div>
      </div>
    </section>

    <section className="section surface-alt">
      <div className="container-x">
        <p className="eyebrow">What we stand for</p>
        <h2 className="h-section mt-3">Key Highlights</h2>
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
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href="/leadership/" className="card-link flex items-center justify-between p-6">
            <span><span className="block font-semibold text-ink dark:text-white">Leadership</span><span className="mt-1 block text-sm text-steel dark:text-slate-300">The team behind next-generation communication</span></span>
            <ArrowRight className="shrink-0 text-brand dark:text-brand-light" />
          </Link>
          <Link href="/careers/" className="card-link flex items-center justify-between p-6">
            <span><span className="block font-semibold text-ink dark:text-white">Careers</span><span className="mt-1 block text-sm text-steel dark:text-slate-300">Open to learners, dreamers and builders</span></span>
            <ArrowRight className="shrink-0 text-brand dark:text-brand-light" />
          </Link>
        </div>
      </div>
    </section>
  </>
);

export default Story;
