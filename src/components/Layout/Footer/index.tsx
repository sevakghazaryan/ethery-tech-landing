import Link from "next/link";
import Image from "next/image";
import { ProductItems, SolutionsItems, companyLinks, supportLink, linkedin } from "@/app/api/data";
import { LinkedIn } from "@/components/ui/Icons";

const EMAIL = "contact@ethery.tech";
const PHONE = "+37494426764";
const PHONE_DISPLAY = "+374 94 426764";

const linkCls = "inline-block py-1 text-foottext hover:text-white";
const headCls = "font-mono text-xs uppercase tracking-[0.16em] text-white/50";

// Same columns and wording as before (Solutions, Company, Support), plus a
// Products column so every product page is one click from anywhere.
const Footer = () => (
  <footer className="border-t border-white/10 bg-night text-sm print:hidden">
    <div className="container-x grid grid-cols-2 gap-10 py-14 lg:grid-cols-12">
      <div className="col-span-2 lg:col-span-3">
        <Link href="/" aria-label="Ethery Tech home" className="inline-flex min-h-11 items-center gap-2.5">
          <Image src="/icon/logo_vector.svg" alt="" width={44} height={25} className="h-6 w-auto" />
          <span className="text-[17px] font-semibold text-white">Ethery Tech</span>
        </Link>
      </div>

      <div className="lg:col-span-3">
        <h2 className={headCls}>Products</h2>
        <ul className="mt-4 grid gap-1">
          {ProductItems.map((p) => (
            <li key={p.id}><Link href={`/product/${p.id}/`} className={linkCls}>{p.title}</Link></li>
          ))}
        </ul>
      </div>

      {/* Below lg, Solutions, Company and Support share the right-hand column so
          the two columns end at about the same height; from lg they are three columns. */}
      <div className="grid content-start gap-8 lg:contents">
      <div className="lg:col-span-3">
        <h2 className={headCls}>Solutions</h2>
        <ul className="mt-4 grid gap-1">
          {SolutionsItems.map((s) => (
            <li key={s.id}><Link href={`/solution/${s.id}/`} className={linkCls}>{s.title}</Link></li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-3 grid content-start gap-8">
        <div>
          <h2 className={headCls}>Company</h2>
          <ul className="mt-4 grid gap-1">
            {companyLinks.map((c) => (
              <li key={c.href}><Link href={`${c.href}/`} className={linkCls}>{c.link}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={headCls}>Support</h2>
          <ul className="mt-4 grid gap-1">
            {supportLink.map((s) => (
              <li key={s.link}><Link href={s.link === "Request demo" ? "/contact/?form=demo" : `${s.href}/`} className={linkCls}>{s.link}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container-x flex items-center justify-between gap-4 py-6 text-foottext">
        {/* Wraps between items on phones, never leaving the "|" at a line end. */}
        <p className="flex flex-wrap items-center gap-x-2">
          <span>© {new Date().getFullYear()} Ethery Tech.</span>
          <a href={`mailto:${EMAIL}`} className="inline-block py-1 hover:text-white">{EMAIL}</a>
          <span aria-hidden="true" className="hidden sm:inline">|</span>
          <a href={`tel:${PHONE}`} className="inline-block py-1 hover:text-white">{PHONE_DISPLAY}</a>
        </p>
        {linkedin && (
          <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="Ethery Tech on LinkedIn" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-white/5 hover:text-white">
            <LinkedIn />
          </a>
        )}
      </div>
    </div>
  </footer>
);

export default Footer;
