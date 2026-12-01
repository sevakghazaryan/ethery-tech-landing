"use client";

import { useEffect, useId, useRef, type RefObject } from "react";
import { Check } from "@/components/ui/Icons";

interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  /** Where focus goes after the dialog closes (for example the form heading). */
  returnFocusRef?: RefObject<HTMLElement | null>;
}

// Confirmation shown after a form is sent. A native modal <dialog>: it is
// announced with its title, keeps focus inside, closes with Escape, the close
// buttons or a click outside, and then hands focus back to the form.
const SuccessDialog = ({ isOpen, onClose, title, description, returnFocusRef }: SuccessDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      primaryRef.current?.focus();
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      onClose();
      returnFocusRef?.current?.focus();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose, returnFocusRef]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClick={(e) => { if (e.target === ref.current) close(); }}
      className="m-auto w-[min(92vw,420px)] rounded-2xl border border-ink/10 bg-white p-0 text-ink shadow-2xl backdrop:bg-night/70 dark:border-line dark:bg-panel dark:text-white"
    >
      <div className="relative p-6 text-center sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-lg text-steel hover:bg-ink/5 hover:text-ink dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-brand-light/10 dark:text-brand-light" aria-hidden="true">
          <Check width={24} height={24} />
        </span>
        <h2 id={titleId} className="mt-4 text-xl font-bold">{title}</h2>
        <p id={descId} className="mt-2 text-sm leading-relaxed text-steel dark:text-slate-300">{description}</p>
        <button ref={primaryRef} type="button" onClick={close} className="btn-primary mt-6 w-full">Close</button>
      </div>
    </dialog>
  );
};

export default SuccessDialog;
