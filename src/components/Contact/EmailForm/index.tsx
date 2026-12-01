"use client";

import React, { Fragment, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import SuccessDialog from "@/components/Modals/SuccessDialog";
import { FormAlert, TextAreaField, TextField, focusFirstInvalid, revealFormTop, rules, useFormValidation } from "@/components/Contact/formKit";
import ContactAside from "@/components/Contact/ContactAside";

const EmailForm = () => {
  /**
   * Email Form Component with Validation
   */

  const [formData, setFormData] = useState({
    full_name: "",
    work_email: "",
    subject: "",
    message: "",
    company: "",
    phone: "",
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const { errors, setErrors, onChangeValue, onBlurValue, validateAll } = useFormValidation({
    full_name: rules.required("Full Name is required"),
    work_email: rules.email("Email is required"),
    subject: rules.required("Subject is required"),
    message: rules.required("Message is required"),
  });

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
      const result = await emailjs.send(
        "service_cp8yeeo", // Service ID
        "template_aby5rdu", // Template ID
        formData,
        "pCvOyJF65oD7cM4kw" // Public Key
      );

      if (result.status !== 200) {
        throw new Error("Failed to send message");
      }

      setErrors({});
      setFormData({
        full_name: "",
        work_email: "",
        subject: "",
        message: "",
        company: "",
        phone: "",

      });
      setModalOpen(true);
    } catch (err) {
      // Never claim success on a failed send - tell the visitor instead.
      console.error("Failed to send email:", err);
      setErrors((prev) => ({
        ...prev,
        _form: "We could not send your message right now. Please try again or email contact@ethery.tech.",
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
              <h2 ref={headingRef} tabIndex={-1} className="text-3xl font-bold text-ink focus:outline-none dark:text-white">Email Us</h2>
              <p className="mt-2 text-sm text-steel dark:text-slate-400">Fields marked * are required.</p>
              <form ref={formRef} noValidate className="mt-6 grid gap-5" onSubmit={handleSubmit}>
                {errors._form && <FormAlert>{errors._form}</FormAlert>}
                <TextField id="full_name" label="Full Name" required autoComplete="name" value={formData.full_name} onChange={handleChange} onBlur={handleBlur} error={errors.full_name} />
                <TextField id="work_email" type="email" label="Email" required autoComplete="email" value={formData.work_email} onChange={handleChange} onBlur={handleBlur} error={errors.work_email} />
                <TextField id="subject" label="Subject" required value={formData.subject} onChange={handleChange} onBlur={handleBlur} error={errors.subject} placeholder="A short text field about what the request is about" />
                <TextAreaField id="message" label="Message" required value={formData.message} onChange={handleChange} onBlur={handleBlur} error={errors.message} placeholder="Tell us a bit about your needs... " />
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField id="company" label="Company (optional)" autoComplete="organization" value={formData.company} onChange={handleChange} />
                  <TextField id="phone" type="tel" label="Phone (optional)" autoComplete="tel" value={formData.phone} onChange={handleChange} />
                </div>
                <div>
                  <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
            <ContactAside />
          </div>
        </div>
      </section>

      {/* Modal */}
      <SuccessDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        returnFocusRef={headingRef}
        title="Success!"
        description={"Thank you for reaching out! We’ve received your message and will get back to you as soon as possible. 🎉"}
      />
    </Fragment>
  );
};

export default EmailForm;
