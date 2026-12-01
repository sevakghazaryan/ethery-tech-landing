"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LeadershipMembers, ProductItems, SolutionsItems } from "@/app/api/data";

const ROUTES = [
  "/", "/about/", "/products/", "/solutions/", "/contact/", "/careers/", "/leadership/",
  ...ProductItems.map((p) => `/product/${p.id}/`),
  ...SolutionsItems.map((s) => `/solution/${s.id}/`),
  ...LeadershipMembers.map((m) => `/leadership/${m.id}/`),
];

function distance(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

// Suggests the closest real page for a mistyped URL. Renders nothing until it
// runs in the browser, so the page works the same without JavaScript.
const DidYouMean = () => {
  const [match, setMatch] = useState<string | null>(null);

  useEffect(() => {
    const path = (decodeURIComponent(window.location.pathname).toLowerCase().replace(/\/+$/, "") + "/").replace(/^\/?/, "/");
    let best: string | null = null;
    let bestScore = Infinity;
    for (const r of ROUTES) {
      if (r === "/") continue;
      const d = distance(path, r);
      if (d < bestScore) { bestScore = d; best = r; }
    }
    // Only suggest when the typo is small relative to the route length.
    if (best && bestScore > 0 && bestScore <= Math.max(3, Math.floor(best.length * 0.35))) {
      setMatch(best);
      return;
    }
    // Shortened links such as /solution/uav/: suggest the only page whose last
    // segment starts with what was typed.
    const segments = path.split("/").filter(Boolean);
    const last = segments.pop();
    if (!last || last.length < 3) return;
    const parent = `/${segments.map((s) => `${s}/`).join("")}`;
    const candidates = ROUTES.filter((r) => r !== path && r.startsWith(parent) && r.slice(parent.length).startsWith(last));
    if (candidates.length === 1) setMatch(candidates[0]);
  }, []);

  if (!match) return null;
  return (
    <p className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-lg border border-ink/10 bg-white px-4 py-2.5 text-steel dark:border-line dark:bg-panel dark:text-slate-300">
      Did you mean
      <Link href={match} className="inline-block py-1 font-mono text-sm font-medium text-brand underline underline-offset-4 dark:text-brand-light">{match}</Link>?
    </p>
  );
};

export default DidYouMean;
