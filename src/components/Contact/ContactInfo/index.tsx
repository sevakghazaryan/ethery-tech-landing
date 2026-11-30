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
    <section className="section pb-12">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Let’s Connect</p>
          <h2 className="h-section mt-3">How can we help?</h2>
          <p className="lead mt-4">Get in touch with us for demos, partnerships, or career opportunities. Our team is ready to assist you.</p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {options.map((o) => {
            const on = active === o.key;
            return (
              <li key={o.key}>
                <div className={`card flex h-full flex-col p-6 transition ${on ? "border-brand ring-1 ring-brand dark:border-brand-light dark:ring-brand-light" : ""}`}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mist dark:bg-white/5">
                    <i aria-hidden="true" className="inline-block h-8 w-8 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url('${o.icon}')` }} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-ink dark:text-white">{o.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-steel dark:text-slate-300">{o.text}</p>
                  <button
                    type="button"
                    onClick={o.onClick}
                    aria-pressed={on}
                    className={`mt-6 ${on ? "btn-primary" : "btn-secondary"}`}
                  >
                    {o.cta} <ArrowRight />
                  </button>
                  {o.key === "email" && (
                    <a href={`mailto:${EMAIL}`} className="mt-3 inline-flex min-h-11 items-center justify-center text-sm text-steel underline-offset-4 hover:underline dark:text-slate-300">
                      or write to {EMAIL}
                    </a>
                  )}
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
