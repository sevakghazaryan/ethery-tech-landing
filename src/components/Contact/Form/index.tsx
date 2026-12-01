"use client";

import React, { Fragment, useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ProductItems } from "@/app/api/data";
import { familyOf } from "@/app/api/catalog";
import SuccessDialog from "@/components/Modals/SuccessDialog";
import { FormAlert, SelectField, TextAreaField, TextField, focusFirstInvalid, revealFormTop, rules, useFormValidation } from "@/components/Contact/formKit";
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
  const formRef = useRef<HTMLFormElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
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

  const { errors, setErrors, onChangeValue, onBlurValue, validateAll } = useFormValidation({
    full_name: rules.required("Full Name is required"),
    company: rules.required("Company is required"),
    work_email: rules.email("Email is required"),
    interest: rules.required("Select at least one area of interest"),
  });

  const handleInterestSelect = (item: string) => {
    setFormData((prev) => ({ ...prev, interest: item }));
    onChangeValue("interest", item);
  };

  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    onChangeValue(name, value);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onBlurValue(e.target.name, e.target.value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(validateAll(formData)).length) {
      focusFirstInvalid(formRef.current);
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
          focusFirstInvalid(formRef.current);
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
      revealFormTop(formRef.current);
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
                <h2 ref={headingRef} tabIndex={-1} className="text-3xl focus:outline-none font-bold text-ink dark:text-white">Request Demo</h2>
                <p className="mt-2 text-sm text-steel dark:text-slate-400">Fields marked * are required.</p>

                <form ref={formRef} noValidate className="mt-6 grid gap-5" onSubmit={handleSubmit}>
                  {errors._form && <FormAlert>{errors._form}</FormAlert>}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <TextField id="full_name" label="Full Name" required autoComplete="name" value={formData.full_name} onChange={handleChange} onBlur={handleBlur} error={errors.full_name} />
                    <TextField id="company" label="Company" required autoComplete="organization" value={formData.company} onChange={handleChange} onBlur={handleBlur} error={errors.company} />
                    <TextField id="title" label="Job Title / Role" autoComplete="organization-title" value={formData.title} onChange={handleChange} />
                    <TextField id="work_email" type="email" label="Email" required autoComplete="email" value={formData.work_email} onChange={handleChange} onBlur={handleBlur} error={errors.work_email} />
                  </div>
                  <TextField id="phone" type="tel" label="Phone number (optional)" autoComplete="tel" value={formData.phone} onChange={handleChange} />
                  <SelectField id="interest" label="Area of Interest" required value={formData.interest} onChange={(e) => handleInterestSelect(e.target.value)} error={errors.interest}>
                    <option value="" disabled>Select option</option>
                    {interestOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </SelectField>
                  <TextAreaField id="message" label="Message / Notes" value={formData.message} onChange={handleChange} placeholder="Tell us a bit about your needs or project…" />

                  {/* Honeypot (keep empty) */}
                  <input type="text" name="website" value="" hidden readOnly />

                  <div>
                    <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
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
        <SuccessDialog
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            returnFocusRef={headingRef}
            title="Success!"
            description="Thank you for your request! Our team will contact you shortly to schedule your demo. 🎉"
        />
      </Fragment>
  );
};

export default ContactForm;
