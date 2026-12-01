import React, { FC } from "react";
import { ArrowRight, Briefcase, Calendar, Mail } from "@/components/ui/Icons";

interface ContactInfoProps {
  active: "demo" | "careers" | "email";
  handleCarrers: () => void;
  handleDemo: () => void;
  handleEmail: () => void;
}

const EMAIL = "contact@ethery.tech";

// Three ways to get in touch. Each card switches the form below it; the
// pressed card shows which form is open.
const ContactInfo: FC<ContactInfoProps> = ({ active, handleCarrers, handleDemo, handleEmail }) => {
  const options = [
    {
      key: "demo" as const,
      icon: Calendar,
      title: "Request demo",
      text: "Discover how our radio systems can support your mission. Schedule a personalized demo with our team.",
      cta: "Request Now",
      onClick: handleDemo,
    },
    {
      key: "email" as const,
      icon: Mail,
      title: "Email Us",
      text: "Have questions or specific requirements? Send us a message and we’ll get back to you shortly.",
      cta: "Send Email",
      onClick: handleEmail,
    },
    {
      key: "careers" as const,
      icon: Briefcase,
      title: "Careers",
      text: "Join our mission to build next-generation communication solutions. Submit your CV today.",
      cta: "Apply Now",
      onClick: handleCarrers,
    },
  ];

  return (
    <section className="pb-12">
      <div className="container-x">
        <ul className="grid gap-5 md:grid-cols-3">
          {options.map((o) => {
            const on = active === o.key;
            return (
              <li key={o.key}>
                {/* The whole card is the button's click area (stretched ::after); the email link sits above it. */}
                <div className={`card relative flex h-full cursor-pointer flex-col p-5 transition-colors sm:p-6 ${on ? "border-brand ring-1 ring-brand dark:border-brand-light dark:ring-brand-light" : "hover:border-brand/40 dark:hover:border-brand-light/40"}`}>
                  <div className="flex items-center gap-4 md:flex-col md:items-start">
                    {/* Same inline line icons and tile as the rest of the site. */}
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? "bg-brand text-white dark:bg-brand-light dark:text-night" : "bg-brand/10 text-brand dark:bg-brand-light/10 dark:text-brand-light"}`}>
                      <o.icon width={22} height={22} />
                    </span>
                    <h3 className="text-xl font-semibold text-ink dark:text-white">{o.title}</h3>
                  </div>
                  <p className="mt-2 flex-1 leading-relaxed text-steel dark:text-slate-300">
                    {o.text}
                    {o.key === "email" && (
                      <> <a href={`mailto:${EMAIL}`} className="relative z-10 font-medium text-ink underline underline-offset-4 dark:text-white">{EMAIL}</a></>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={o.onClick}
                    aria-pressed={on}
                    className={`mt-5 after:absolute after:inset-0 after:rounded-2xl after:content-[''] ${on ? "btn-primary" : "btn-secondary"}`}
                  >
                    {o.cta} <ArrowRight />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ContactInfo;
