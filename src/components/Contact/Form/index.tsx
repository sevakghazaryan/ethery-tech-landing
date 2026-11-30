"use client";

import React, { Fragment, useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ProductItems } from "@/app/api/data";
import { familyOf } from "@/app/api/catalog";
import ModalDemo from "@/components/Modals/SuccesDemo";
import ContactAside from "@/components/Contact/ContactAside";
import { parseApiResponse } from "@/utils/parseApiResponse";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    company: "",
    title: "",
    work_email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const interestOptions = [
    "Integrated Radio Systems",
    "Handheld Digital Radios",
    "UAV Radio Modules",
    "Industrial Radios",
    "Repeaters",
    "Smart Metering",
    "OEM Solutions",
  ];

  // Coming from a product page (?product=et-air-100): preselect that product's
  // family as the area of interest and name the product in the message.
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");
  useEffect(() => {
    const product = ProductItems.find((p) => p.id === productParam);
    if (!product) return;
    const family = familyOf(product.id);
    setFormData((prev) => ({
      ...prev,
      interest: interestOptions.includes(family) ? family : prev.interest,
      message: prev.message || `Product of interest: ${product.title}`,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productParam]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.full_name.trim()) newErrors.full_name = "Full Name is required";
    if (!formData.company.trim()) newErrors.company = "Company is required";

    if (!formData.work_email.trim()) {
      newErrors.work_email = "Work Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.work_email)) {
      newErrors.work_email = "Enter a valid email";
    }

    if (!formData.interest.trim())
      newErrors.interest = "Select at least one area of interest";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "full_name":
        return value.trim() ? null : "Full Name is required";
      case "company":
        return value.trim() ? null : "Company is required";
      case "work_email":
        if (!value.trim()) return "Work Email is required";
        if (!/\S+@\S+\.\S+/.test(value)) return "Enter a valid email";
        return null;
      case "interest":
        return value.trim() ? null : "Select at least one area of interest";
      default:
        return null;
    }
  };

  const handleInterestSelect = (item: string) => {
    setFormData((prev) => ({ ...prev, interest: item }));
    setErrors((prev) => {
      const message = validateField("interest", item);
      const next = { ...prev };
      if (message) next.interest = message; else delete next.interest;
      return next;
    });
  };

  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const message = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[name] = message; else delete next[name];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setLoading(true);

    try {
      const body = new FormData();
      body.append("full_name", formData.full_name);
      body.append("company", formData.company);
      body.append("title", formData.title);
      body.append("work_email", formData.work_email);
      body.append("phone", formData.phone);
      body.append("interest", formData.interest);
      body.append("message", formData.message);
      body.append("website", "");

      const res = await fetch("/api/send-demo.php", {
        method: "POST",
        body,
      });

      const data = await parseApiResponse(res);

      if (!res.ok) {
        // The API returns per-field messages, so point the visitor at the
        // field that actually failed instead of only showing a banner.
        const fieldErrors =
            data?.errors && typeof data.errors === "object" ? data.errors : null;
        if (fieldErrors) {
          setErrors({ ...fieldErrors, _form: data?.message || "Please fill required fields correctly." });
          sectionRef.current?.scrollIntoView({ behavior: "smooth" });
          return;
        }
        throw new Error(data?.message || "Failed to send message");
      }

      // success
      setErrors({});
      setFormData({
        full_name: "",
        company: "",
        title: "",
        work_email: "",
        phone: "",
        interest: "",
        message: "",
      });
      setModalOpen(true);
    } catch (err) {
      // surface a top-level error under the email field (or anywhere you prefer)
      setErrors((prev) => ({
        ...prev,
        _form: err instanceof Error ? err.message : "Failed to send message",
      }));
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    } finally {
      setLoading(false);
    }
  };

  return (
      <Fragment>
        <section ref={sectionRef} className="pb-24">
          <div className="container-x">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div className="card min-w-0 p-6 sm:p-10">
                <h2 className="mb-8 text-3xl font-bold text-ink dark:text-white">Request Demo</h2>
                <p className="-mt-5 mb-6 text-sm text-steel dark:text-slate-400">Fields marked * are required.</p>

                <form className="flex flex-wrap w-full m-auto justify-between" onSubmit={handleSubmit}>
                  {/* Global error (optional) */}
                  {errors._form && (
                      <p role="alert" className="w-full text-red-600 dark:text-red-400 text-sm mb-2">{errors._form}</p>
                  )}
                  <div className="sm:flex gap-3 w-full">
                    <div className="mx-0 my-2.5 flex-1">
                      <label htmlFor="full_name" className="pb-3 inline-block text-17">Full Name*</label>
                      <input
                          type="text"
                          id="full_name"
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleChange}
                          className={`w-full text-17 px-4 py-2.5 rounded-lg border ${errors.full_name ? "border-red-500" : "border-field"} dark:border-field-dark dark:text-white dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0`}
                      />
                      {errors.full_name && <p role="alert" className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.full_name}</p>}
                    </div>

                    <div className="mx-0 my-2.5 flex-1">
                      <label htmlFor="company" className="pb-3 inline-block text-17">Company*</label>
                      <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className={`w-full text-17 px-4 py-2.5 rounded-lg border ${errors.company ? "border-red-500" : "border-field"} dark:border-field-dark dark:text-white dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0`}
                      />
                      {errors.company && <p role="alert" className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.company}</p>}
                    </div>
                  </div>
                  <div className="sm:flex gap-3 w-full">
                    <div className="mx-0 my-2.5 flex-1">
                      <label htmlFor="title" className="pb-3 inline-block text-17">Job Title / Role</label>
                      <input
                          type="text"
                          id="title"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="w-full text-17 px-4 py-2.5 rounded-lg border border-field dark:border-field-dark dark:text-white dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0"
                      />
                    </div>
                    <div className="mx-0 my-2.5 flex-1">
                      <label htmlFor="work_email" className="pb-3 inline-block text-17">Email*</label>
                      <input
                          type="email"
                          id="work_email"
                          name="work_email"
                          value={formData.work_email}
                          onChange={handleChange}
                          className={`w-full text-17 px-4 py-2.5 rounded-lg border ${errors.work_email ? "border-red-500" : "border-field"} dark:border-field-dark dark:text-white dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0`}
                      />
                      {errors.work_email && <p role="alert" className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.work_email}</p>}
                    </div>
                  </div>
                  <div className="mx-0 my-2.5 w-full">
                    <label htmlFor="phone" className="pb-3 inline-block text-17">Phone number (optional)</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full text-17 px-4 py-2.5 rounded-lg border border-field dark:border-field-dark dark:text-white dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0"
                    />
                  </div>
                  <div className="mx-0 my-2.5 w-full relative">
                    <label htmlFor="interest" className="pb-3 inline-block text-17">Area of Interest*</label>
                    <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={(e) => handleInterestSelect(e.target.value)}
                        className={`w-full text-left px-4 py-2.5 rounded-lg border ${formData.interest ? "dark:text-white" : "text-steel dark:text-slate-400"} ${errors.interest ? "border-red-500" : "border-field"} dark:border-field-dark dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0`}
                    >
                      <option value="" disabled>Select option</option>
                      {interestOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.interest && <p role="alert" className="text-red-600 dark:text-red-400 text-sm mt-1">{errors.interest}</p>}
                  </div>
                  <div className="mx-0 my-2.5 w-full">
                    <label htmlFor="message" className="pb-3 inline-block text-17">Message / Notes</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us a bit about your needs or project…"
                        className="w-full text-17 px-4 py-2.5 rounded-lg border border-field dark:border-field-dark dark:text-white dark:bg-transparent transition-all duration-500 focus:border-primary focus:outline-0"
                    />
                  </div>

                  {/* Honeypot (keep empty) */}
                  <input type="text" name="website" value="" hidden readOnly className="dark:bg-darkmode" />

                  <div className="mx-0 my-2.5 w-full">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:w-auto bg-primary rounded-lg text-white py-4 px-8 mt-4 inline-block hover:bg-blue-700 disabled:opacity-60"
                    >
                      {loading ? "Sending..." : "Request Demo"}
                    </button>
                  </div>
                </form>
              </div>

              <ContactAside />
            </div>
          </div>
        </section>

        {/* Modal Demo Component Success  */}
        <ModalDemo
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Success!"
            description="Thank you for your request! Our team will contact you shortly to schedule your demo. 🎉"
        />
      </Fragment>
  );
};

export default ContactForm;
