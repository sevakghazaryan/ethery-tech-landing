"use client";

import { Printer } from "./Icons";

// Opens the browser's print dialog; the product page has a print layout,
// so "Save as PDF" gives a one-page spec sheet.
const PrintButton = ({ className = "btn-secondary" }: { className?: string }) => (
  <button type="button" onClick={() => window.print()} className={`${className} print:hidden`}>
    <Printer /> Print spec sheet
  </button>
);

export default PrintButton;
