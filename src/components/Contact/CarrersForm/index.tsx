"use client";

import React, { Fragment, useState, useRef } from "react";
import SuccessDialog from "@/components/Modals/SuccessDialog";
import { FieldLabel, FieldMessages, FormAlert, TextAreaField, TextField, focusFirstInvalid, revealFormTop, rules, useFormValidation } from "@/components/Contact/formKit";

const MAX_CV_BYTES = 10 * 1024 * 1024;
import ContactAside from "@/components/Contact/ContactAside";
import { parseApiResponse } from "@/utils/parseApiResponse";

const CareersForm = () => {
  /**
   * Careers Application Form Component with Validation
   */
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    role: "",
    cv: null as File | null,
    phone: "",
    linkedin: "",
    note: "",
    consent: false,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const [cvFile, setCvFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);

  const [statusMsg, setStatusMsg] = useState<null | { type: "ok" | "err"; text: string }>(null);

  const { errors, setErrors, setField, onChangeValue, onBlurValue, validateAll } = useFormValidation({
    from_name: rules.required("Full Name is required"),
    from_email: rules.email("Email is required"),
    role: rules.required("Role / Department of Interest is required"),
    cv: (file) =>
      !file ? "CV Attachment is required" : (file as File).size > MAX_CV_BYTES ? "File size must be under 10MB" : null,
    consent: rules.checked("You must agree to be contacted"),
  });

  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    const fieldValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));
    // A checkbox has no "typing" phase, so check it straight away.
    if (type === "checkbox") setField(name, fieldValue ? null : errors[name] ?? null);
    else onChangeValue(name, fieldValue);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onBlurValue(e.target.name, e.target.value);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file && file.size > MAX_CV_BYTES) {
      setField("cv", "File size must be under 10MB");
      setCvFile(null);
      setFormData((p) => ({ ...p, cv: null }));
    } else {
      setCvFile(file);
      setFormData((prev) => ({ ...prev, cv: file }));
      setField("cv", null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    if (Object.keys(validateAll({ ...formData, cv: cvFile })).length) {
      focusFirstInvalid(formRef.current);
      return;
    }

    setLoading(true);

    try {
      const body = new FormData();
      body.append("from_name", formData.from_name);
      body.append("from_email", formData.from_email);
      body.append("role", formData.role);
      if (cvFile) body.append("cv", cvFile, cvFile.name);
      body.append("phone", formData.phone || "");
      body.append("linkedin", formData.linkedin || "");
      body.append("note", formData.note || "");
      body.append("consent", formData.consent ? "1" : "0");
      body.append("website", "");

      const res = await fetch("/api/send-careers.php", {
        method: "POST",
        body,
      });

      const payload = await parseApiResponse(res);

      if (!res.ok) {
        const msg = payload.message || payload.error || "Failed to send application";

        // The API returns per-field messages, so highlight the offending
        // fields instead of only showing the banner under the button.
        if (payload.errors && typeof payload.errors === "object") {
          setErrors(payload.errors);
          focusFirstInvalid(formRef.current);
        }

        throw new Error(String(msg));
      }

      // Success
      setStatusMsg({ type: "ok", text: "Application submitted successfully!" });
      setFormData({
        from_name: "",
        from_email: "",
        role: "",
        cv: null,
        phone: "",
        linkedin: "",
        note: "",
        consent: false,
      });
      setCvFile(null);
      setErrors({});
      setModalOpen(true);
    } catch (err: any) {
      // Error: show inline error text and DO NOT open success modal
      const msg = err?.message || "Failed to send application. Try again later.";
      setStatusMsg({ type: "err", text: msg });
      revealFormTop(formRef.current);

      // If you prefer an error modal, uncomment below and pass a different modal component/title/description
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
                <h2 ref={headingRef} tabIndex={-1} className="text-3xl font-bold text-ink focus:outline-none dark:text-white">Careers</h2>
                <p className="mt-2 text-sm text-steel dark:text-slate-400">Fields marked * are required.</p>
                <form ref={formRef} noValidate className="mt-6 grid gap-5" onSubmit={handleSubmit}>
                  {statusMsg?.type === "err" && <FormAlert>{statusMsg.text}</FormAlert>}
                  <TextField id="from_name" label="Full Name" required autoComplete="name" value={formData.from_name} onChange={handleChange} onBlur={handleBlur} error={errors.from_name} />
                  <TextField id="from_email" type="email" label="Email" required autoComplete="email" value={formData.from_email} onChange={handleChange} onBlur={handleBlur} error={errors.from_email} />
                  <TextField id="role" label="Role / Department of Interest" required value={formData.role} onChange={handleChange} onBlur={handleBlur} error={errors.role} />
                  <div className="min-w-0">
                    <FieldLabel htmlFor="cv-upload" required>CV Attachment</FieldLabel>
                    {/* The native input stays focusable (visually hidden); the drop zone below is its visible face. */}
                    <div className="relative">
                      <input
                          id="cv-upload"
                          type="file"
                          name="cv"
                          required
                          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          onChange={handleFileChange}
                          aria-invalid={errors.cv ? true : undefined}
                          aria-describedby={`cv-upload-hint${errors.cv ? " cv-upload-error" : ""}`}
                          className="peer sr-only"
                      />
                      <label
                          htmlFor="cv-upload"
                          className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-3 text-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand dark:peer-focus-visible:outline-brand-light ${
                              errors.cv
                                  ? "border-red-600 bg-red-50 text-red-700 dark:border-red-400 dark:bg-red-950/30 dark:text-red-300"
                                  : "border-field text-steel hover:border-brand dark:border-field-dark dark:text-slate-300 dark:hover:border-brand-light"
                          }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 12h2a2 2 0 002-2V7a2 2 0 00-2-2h-2m-4 12h-4m0 0V4m0 12l-4-4m4 4l4-4" />
                        </svg>
                        <span className="min-w-0 break-words">{formData.cv ? formData.cv.name : "Upload your CV"}</span>
                      </label>
                    </div>
                    <FieldMessages id="cv-upload" hint="PDF, DOC or DOCX, up to 10 MB." error={errors.cv} />
                  </div>
                  <TextField id="phone" type="tel" label="Phone (optional)" autoComplete="tel" value={formData.phone} onChange={handleChange} />
                  <TextField id="linkedin" type="url" label="LinkedIn / Portfolio link (optional)" autoComplete="url" value={formData.linkedin} onChange={handleChange} />
                  <TextAreaField id="note" label="Message (optional)" value={formData.note} onChange={handleChange} />
                  <div>
                    <div className="flex items-center gap-3">
                      <input
                          type="checkbox"
                          id="consent"
                          name="consent"
                          required
                          checked={formData.consent}
                          onChange={handleChange}
                          aria-invalid={errors.consent ? true : undefined}
                          aria-describedby={errors.consent ? "consent-error" : undefined}
                          className="h-6 w-6 shrink-0 accent-brand"
                      />
                      <label htmlFor="consent">
                        I agree to be contacted about my application.<span aria-hidden="true">*</span>
                      </label>
                    </div>
                    <FieldMessages id="consent" error={errors.consent} />
                  </div>
                  <div>
                    <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                      {loading ? "Submitting..." : "Submit Application"}
                    </button>
                    {statusMsg?.type === "ok" && (
                        <p role="status" className="mt-3 text-sm text-emerald-700 dark:text-emerald-400">{statusMsg.text}</p>
                    )}
                  </div>
                </form>
              </div>
              <ContactAside />
            </div>
          </div>
        </section>
        {/* Success Modal */}
        <SuccessDialog
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            returnFocusRef={headingRef}
            title="Success!"
            description={"Application submitted successfully. We’ll contact you if we move forward with your profile․ 🎉"}
        />
      </Fragment>
  );
};

export default CareersForm;
