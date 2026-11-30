import React, { FC } from "react";
import { ArrowRight } from "@/components/ui/Icons";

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
      icon: "/icon/request-demo-icon.svg",
      title: "Request demo",
      text: "Discover how our radio systems can support your mission. Schedule a personalized demo with our team.",
      cta: "Request Now",
      onClick: handleDemo,
    },
    {
      key: "email" as const,
      icon: "/icon/email-us-icon.svg",
      title: "Email Us",
      text: "Have questions or specific requirements? Send us a message and we’ll get back to you shortly.",
      cta: "Send Email",
      onClick: handleEmail,
    },
    {
      key: "careers" as const,
      icon: "/icon/career-icon.svg",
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
                <div className={`card flex h-full flex-col p-5 sm:p-6 transition ${on ? "border-brand ring-1 ring-brand dark:border-brand-light dark:ring-brand-light" : ""}`}>
                  <div className="flex items-center gap-4 md:flex-col md:items-start">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist md:h-14 md:w-14 dark:bg-white/5">
                      <i aria-hidden="true" className="inline-block h-7 w-7 bg-contain bg-center bg-no-repeat md:h-8 md:w-8" style={{ backgroundImage: `url('${o.icon}')` }} />
                    </span>
                    <h3 className="text-xl font-semibold text-ink dark:text-white">{o.title}</h3>
                  </div>
                  <p className="mt-2 flex-1 leading-relaxed text-steel dark:text-slate-300">
                    {o.text}
                    {o.key === "email" && (
                      <> <a href={`mailto:${EMAIL}`} className="font-medium text-ink underline underline-offset-4 dark:text-white">{EMAIL}</a></>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={o.onClick}
                    aria-pressed={on}
                    className={`mt-5 ${on ? "btn-primary" : "btn-secondary"}`}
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
