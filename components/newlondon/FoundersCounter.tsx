"use client";
import { useEffect, useState } from "react";

/**
 * Founding 100 "spots left" counter. Reads the public Google Sheet feed (newLondon.founders.counterCsv):
 * rows `founders_sold,<n>` and `spots_total,<n>`. A daily scheduled task updates founders_sold from GymMaster.
 * If the feed can't be read, it falls back to "Limited to 100 founders" (never shows a wrong number).
 */
export default function FoundersCounter({ src, cap, variant = "panel" }: { src: string; cap: number; variant?: "panel" | "inline" }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    let live = true;
    fetch(src, { credentials: "omit", cache: "no-store" })
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((csv) => {
        const rows = Object.fromEntries(
          csv.split("\n").map((l) => l.split(",").map((c) => c.replace(/^"|"$/g, "").trim())).filter((r) => r.length >= 2).map((r) => [r[0], r[1]]),
        );
        const sold = Number(rows.founders_sold);
        const total = Number(rows.spots_total) || cap;
        if (live && Number.isFinite(sold) && sold >= 0) setLeft(Math.max(0, total - sold));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [src, cap]);

  if (variant === "inline") {
    return <>{left === null ? `Limited to ${cap} founders` : left === 0 ? "All founder spots are claimed" : `${left} of ${cap} founder spots left`}</>;
  }
  const pct = left === null ? 100 : Math.round((left / cap) * 100);
  return (
    <div className="nl-f100" aria-live="polite">
      <div className="nl-f100-top">
        <span>The Founding {cap}</span>
        <span className="v">{left === null ? "Limited" : left === 0 ? "Sold out" : "Spots left"}</span>
      </div>
      <p className="nl-orb nl-f100-num">
        {left === null ? cap : left}
        <small>/{cap}</small>
      </p>
      <div aria-hidden className="nl-bar"><i style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
