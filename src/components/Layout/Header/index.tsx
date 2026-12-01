"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FC } from "react";
import { useTheme } from "next-themes";
import { navGroups, type NavGroup } from "./Navigation/menuData";
import { ArrowRight, ChevronDown } from "@/components/ui/Icons";

const isActive = (path: string, href: string) =>
  href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, ""));

const ThemeButton: FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  // Both icons are in the server HTML and CSS shows the right one from the
  // theme class, which next-themes sets before the first paint. The icon no
  // longer pops in after hydration.
  return (
    <button
      type="button"
      aria-label={!mounted ? "Toggle colour theme" : dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex h-11 w-11 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="hidden dark:block"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="block dark:hidden"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
    </button>
  );
};

const DesktopMenu: FC<{ group: NavGroup; path: string }> = ({ group, path }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  // Set when a mouse hover opened the menu, so the click that usually follows
  // keeps it open instead of toggling it shut. Touch and pen never hover-open.
  const hoverOpened = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const hadFocus = ref.current?.contains(document.activeElement);
      setOpen(false);
      if (hadFocus) btnRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  const active = group.items.some((i) => isActive(path, i.href)) || (group.href ? isActive(path, group.href) : false);

  if (!group.items.length && group.href) {
    return (
      <Link href={group.href} className={`flex h-11 items-center rounded-lg px-3 text-[15px] hover:text-white ${active ? "text-white" : "text-white/70"}`}>
        {group.label}
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") { hoverOpened.current = true; setOpen(true); } }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") { hoverOpened.current = false; setOpen(false); } }}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        onClick={() => {
          if (hoverOpened.current) { hoverOpened.current = false; setOpen(true); }
          else setOpen((o) => !o);
        }}
        className={`flex h-11 items-center gap-1 rounded-lg px-3 text-[15px] hover:text-white ${active ? "text-white" : "text-white/70"}`}
      >
        {group.label}
        <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`absolute left-0 top-full z-50 pt-2 ${open ? "block" : "hidden"}`}>
        <div className={`overflow-hidden rounded-xl border border-white/10 bg-night shadow-2xl ${group.wide ? "w-[520px]" : "w-64"}`}>
          {group.href && (
            <Link href={group.href} className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-sm font-medium text-brand-light hover:bg-white/5">
              {group.overviewLabel ?? `All ${group.label.toLowerCase()}`} <ArrowRight width={16} height={16} />
            </Link>
          )}
          <ul className={`p-2 ${group.wide ? "grid grid-cols-2 gap-1" : "grid gap-1"}`}>
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-lg px-3 py-2.5 hover:bg-white/5 ${isActive(path, item.href) ? "bg-white/5" : ""}`}
                >
                  <span className="block text-sm font-medium text-white">{item.label}</span>
                  {item.hint && <span className="mt-0.5 block text-xs text-white/55">{item.hint}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const Header: FC = () => {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    // Move focus into the drawer, keep Tab inside it, and give focus back on close.
    const first = drawerRef.current?.querySelector<HTMLElement>("a, summary, button");
    requestAnimationFrame(() => requestAnimationFrame(() => first?.focus()));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuBtnRef.current?.focus(); return; }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const items = [menuBtnRef.current, ...Array.from(drawerRef.current.querySelectorAll<HTMLElement>("a, summary, button"))].filter(
        (el): el is HTMLElement => !!el && el.offsetParent !== null
      );
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1]?.focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0]?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Any link in the drawer closes it, including links to the current page
  // (for example "Request demo" while already on /contact/).
  const onDrawerClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night text-white print:hidden">
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href="/" aria-label="Ethery Tech home" className="flex min-h-11 shrink-0 items-center gap-2.5">
          <Image src="/icon/logo_vector.svg" alt="" width={44} height={25} className="h-6 w-auto" priority />
          <span className="text-[17px] font-semibold tracking-tight">Ethery Tech</span>
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {navGroups.map((g) => (
            <DesktopMenu key={g.label} group={g} path={path} />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeButton />
          <Link href="/contact/?form=demo" className="btn-primary hidden min-h-11 px-4 text-sm sm:inline-flex">
            Request demo
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 lg:hidden"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer: full-height panel below the bar; hidden (and out of the tab order) when closed. */}
      <div
        id="mobile-menu"
        ref={drawerRef}
        onClick={onDrawerClick}
        className={`fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-white/10 bg-night duration-200 md:top-[72px] lg:hidden ${open ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]"}`}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col py-4">
          <p className="eyebrow-on-dark pb-2">Menu</p>
          <Link href="/" className={`flex min-h-12 items-center border-b border-white/10 text-lg ${path === "/" ? "text-white" : "text-white/80"}`}>Home</Link>
          {navGroups.map((g) =>
            g.items.length ? (
              <details key={g.label} className="group border-b border-white/10" open={g.items.some((i) => isActive(path, i.href))}>
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-lg text-white/80 [&::-webkit-details-marker]:hidden">
                  {g.label}
                  <ChevronDown className="transition-transform group-open:rotate-180" />
                </summary>
                <ul className="pb-3">
                  {g.href && (
                    <li><Link href={g.href} className="flex min-h-11 items-center gap-2 pl-3 text-brand-light">{g.overviewLabel ?? `All ${g.label.toLowerCase()}`} <ArrowRight width={16} height={16} /></Link></li>
                  )}
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={`flex min-h-11 items-center pl-3 ${isActive(path, item.href) ? "text-white" : "text-white/70"}`}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link key={g.label} href={g.href!} className={`flex min-h-12 items-center border-b border-white/10 text-lg ${isActive(path, g.href!) ? "text-white" : "text-white/80"}`}>{g.label}</Link>
            )
          )}
          <Link href="/contact/?form=demo" className="btn-primary mt-6">Request demo</Link>
          <a href="mailto:contact@ethery.tech" className="mt-4 text-center text-sm text-white/60">contact@ethery.tech</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
