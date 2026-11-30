import Link from "next/link";
import Image from "next/image";
import { ProductItems, SolutionsItems, companyLinks, linkedin } from "@/app/api/data";
import { LinkedIn, Mail, Phone } from "@/components/ui/Icons";

const EMAIL = "contact@ethery.tech";
const PHONE = "+37494426764";
const PHONE_DISPLAY = "+374 94 426764";

const linkCls = "inline-block py-1 text-foottext hover:text-white";

const Footer = () => (
  <footer className="border-t border-white/10 bg-night text-sm">
    <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Link href="/" aria-label="Ethery Tech home" className="inline-flex min-h-11 items-center gap-2.5">
          <Image src="/icon/logo_vector.svg" alt="" width={44} height={25} className="h-6 w-auto" />
          <span className="text-[17px] font-semibold text-white">Ethery Tech</span>
        </Link>
        <p className="mt-3 max-w-xs leading-relaxed text-foottext">
          Secure radio communication systems with intelligent frequency hopping and reliable real-time performance.
        </p>
        <Link href="/contact/?form=demo" className="btn-primary mt-6 min-h-11 px-5 text-sm">Request a demo</Link>
      </div>

      <div className="lg:col-span-3">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">Products</h2>
        <ul className="mt-4 grid gap-1">
          {ProductItems.map((p) => (
            <li key={p.id}><Link href={`/product/${p.id}/`} className={linkCls}>{p.title}</Link></li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-3">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">Solutions</h2>
        <ul className="mt-4 grid gap-1">
          {SolutionsItems.map((s) => (
            <li key={s.id}><Link href={`/solution/${s.id}/`} className={linkCls}>{s.title}</Link></li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-2">
        <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">Company</h2>
        <ul className="mt-4 grid gap-1">
          {companyLinks.map((c) => (
            <li key={c.href}><Link href={`${c.href}/`} className={linkCls}>{c.link}</Link></li>
          ))}
          <li><Link href="/contact/" className={linkCls}>Contact Us</Link></li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container-x flex flex-col gap-4 py-6 text-foottext md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Ethery Tech. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white"><Mail /> {EMAIL}</a>
          <a href={`tel:${PHONE}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white"><Phone /> {PHONE_DISPLAY}</a>
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="Ethery Tech on LinkedIn" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/5 hover:text-white">
              <LinkedIn />
            </a>
          )}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
