import Image from "next/image";
import { linkedin } from "@/app/api/data";
import { LinkedIn, Mail, Phone } from "@/components/ui/Icons";

// Side panel next to every contact form: direct channels for people who prefer them.
// A labelled section rather than <aside>, because it sits inside <main>. The
// decorative photo is shown only beside the form (desktop), not below it on phones.
const ContactAside = () => (
  <section aria-label="Contact details" className="min-w-0 space-y-5">
    <div className="photo-tone relative hidden aspect-[4/3] lg:block overflow-hidden rounded-3xl border border-ink/10 dark:border-line">
      <Image src="/images/contact-page/contact.webp" alt="Contact" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
    </div>
    <div className="card p-6">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-steel dark:text-slate-400">Prefer to reach us directly?</p>
      <ul className="mt-4 grid gap-1 text-ink dark:text-white">
        <li><a href="mailto:contact@ethery.tech" className="flex min-h-11 items-center gap-3 hover:text-brand dark:hover:text-brand-light"><Mail /> contact@ethery.tech</a></li>
        <li><a href="tel:+37494426764" className="flex min-h-11 items-center gap-3 hover:text-brand dark:hover:text-brand-light"><Phone /> +374 94 426764</a></li>
        <li><a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-brand dark:hover:text-brand-light"><LinkedIn /> LinkedIn</a></li>
      </ul>
    </div>
  </section>
);

export default ContactAside;
