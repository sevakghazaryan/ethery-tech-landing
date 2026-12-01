import type { CSSProperties } from "react";

// Props for an element that fades up as it scrolls into view (see
// RevealObserver and globals.css). Items in a list pass their index for a
// short stagger, capped so long lists never wait.
export const reveal = (index = 0): { "data-reveal": true; style?: CSSProperties } =>
  index > 0
    ? { "data-reveal": true, style: { "--reveal-delay": `${Math.min(index, 5) * 70}ms` } as CSSProperties }
    : { "data-reveal": true };
