"use client";

import { useCallback, useState } from "react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

// Shared building blocks for the three contact forms (demo, careers, email):
// one field markup, one validation behaviour, one way to report errors.

export type Errors = Record<string, string>;
export type Rule = (value: unknown) => string | null;

const text = (v: unknown) => String(v ?? "").trim();
export const isEmail = (v: unknown) => /\S+@\S+\.\S+/.test(text(v));

export const rules = {
  required: (message: string): Rule => (v) => (text(v) ? null : message),
  email: (requiredMessage: string): Rule => (v) =>
    !text(v) ? requiredMessage : isEmail(v) ? null : "Enter a valid email",
  checked: (message: string): Rule => (v) => (v ? null : message),
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Validation used by every form: a field is checked when it loses focus (if it
 * has a value), re-checked on every change once it shows an error, and all
 * fields are checked on submit, after which focus moves to the first problem.
 */
export function useFormValidation(fieldRules: Record<string, Rule>) {
  const [errors, setErrors] = useState<Errors>({});

  const setField = useCallback((name: string, message: string | null) => {
    setErrors((prev) => {
      if (message) return prev[name] === message ? prev : { ...prev, [name]: message };
      if (!(name in prev)) return prev;
      const { [name]: _removed, ...rest } = prev;
      return rest;
    });
  }, []);

  const onChangeValue = (name: string, value: unknown) => {
    if (errors[name] && fieldRules[name]) setField(name, fieldRules[name](value));
  };

  const onBlurValue = (name: string, value: unknown) => {
    if (fieldRules[name] && text(value)) setField(name, fieldRules[name](value));
  };

  const validateAll = (data: Record<string, unknown>) => {
    const next: Errors = {};
    for (const [name, rule] of Object.entries(fieldRules)) {
      const message = rule(data[name]);
      if (message) next[name] = message;
    }
    setErrors(next);
    return next;
  };

  return { errors, setErrors, setField, onChangeValue, onBlurValue, validateAll };
}

/** Moves focus to the first invalid field (after React has rendered the errors). */
export const focusFirstInvalid = (form: HTMLFormElement | null) => {
  requestAnimationFrame(() => {
    const el = form?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (!el) return;
    el.focus({ preventScroll: true });
    // The CV input is visually hidden, so scroll its visible drop zone instead.
    const target = (el.classList.contains("sr-only") ? el.parentElement : el) ?? el;
    target.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
};

/** Brings the top of the form (where a send error is shown) into view, below the sticky header. */
export const revealFormTop = (form: HTMLFormElement | null) => {
  requestAnimationFrame(() => {
    if (!form) return;
    const top = form.getBoundingClientRect().top + window.scrollY - 112;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
};

const describedBy = (id: string, error?: string, hint?: string) =>
  [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

type Common = {
  id: string;
  label: ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

/** Label (with a visual-only asterisk for required fields) above a control. */
export const FieldLabel = ({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) => (
  <label htmlFor={htmlFor} className="field-label">
    {children}
    {required && <span aria-hidden="true">*</span>}
  </label>
);

export const FieldMessages = ({ id, error, hint }: { id: string; error?: string; hint?: string }) => (
  <>
    {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
    {error && <p id={`${id}-error`} className="field-error">{error}</p>}
  </>
);

const controlProps = (id: string, error?: string, hint?: string, required?: boolean) => ({
  id,
  name: id,
  required,
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": describedBy(id, error, hint),
  className: `field${error ? " field-invalid" : ""}`,
});

export const TextField = ({ id, label, error, hint, required, className = "", ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) => (
  <div className={`min-w-0 ${className}`}>
    <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>
    <input type="text" {...controlProps(id, error, hint, required)} {...rest} />
    <FieldMessages id={id} error={error} hint={hint} />
  </div>
);

export const TextAreaField = ({ id, label, error, hint, required, className = "", ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <div className={`min-w-0 ${className}`}>
    <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>
    <textarea rows={5} {...controlProps(id, error, hint, required)} {...rest} />
    <FieldMessages id={id} error={error} hint={hint} />
  </div>
);

export const SelectField = ({ id, label, error, hint, required, className = "", children, value, ...rest }: Common & SelectHTMLAttributes<HTMLSelectElement>) => {
  const props = controlProps(id, error, hint, required);
  return (
    <div className={`min-w-0 ${className}`}>
      <FieldLabel htmlFor={id} required={required}>{label}</FieldLabel>
      <select {...props} value={value} className={`${props.className} ${value ? "" : "text-steel dark:text-slate-400"}`} {...rest}>
        {children}
      </select>
      <FieldMessages id={id} error={error} hint={hint} />
    </div>
  );
};

/** Form-level message (send failed, server-side errors). */
export const FormAlert = ({ children }: { children: ReactNode }) => (
  <p role="alert" className="field-error mt-0 rounded-lg border border-red-600/30 bg-red-50 px-4 py-3 dark:border-red-400/30 dark:bg-red-950/30">
    {children}
  </p>
);
