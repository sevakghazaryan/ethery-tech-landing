"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Respect the visitor's OS "reduce motion" setting: entrance animations keep
// their fade but skip the slide (WCAG 2.3.3, prefers-reduced-motion).
const MotionProvider = ({ children }: { children: ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
