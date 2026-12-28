import type { ReactNode } from "react";
import type { ServiceId } from "@/content/services";

const ink = "stroke-primary";
const accent = "stroke-accent";
const solid = "fill-primary";
const solidAccent = "fill-accent";

const matched = [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16];

/** One small, abstract diagram per service, drawn from the chart motif. */
const glyphs: Record<ServiceId, ReactNode> = {
  // Separate lines come together at one decision point.
  "fractional-cfo": (
    <>
      <path className={ink} d="M4 16C60 16 70 60 120 60M4 60H120M4 104C60 104 70 60 120 60" />
      <path className={accent} strokeWidth="4" d="M120 60H190" />
      <circle className={solidAccent} cx="120" cy="60" r="8" />
    </>
  ),
  // A plan that opens into scenarios.
  fpa: (
    <>
      <path className={solidAccent} opacity="0.18" d="M90 70L196 14V106Z" />
      <path className={ink} strokeWidth="3" d="M4 98L34 86L62 90L90 70" />
      <path className={accent} strokeWidth="3" strokeDasharray="7 6" d="M90 70L196 44" />
      <circle className={solidAccent} cx="90" cy="70" r="6" />
    </>
  ),
  // A page: one headline measure and its supporting rows.
  "board-reporting": (
    <>
      <path className={ink} d="M4 8H196V112H4Z" />
      <path className={accent} strokeWidth="8" d="M20 30H112" />
      <path className={ink} strokeWidth="3" d="M20 54H180M20 72H160M20 90H172" />
    </>
  ),
  // Each close is shorter than the last.
  controller: (
    <>
      <path className={ink} strokeWidth="10" d="M4 18H190M4 46H150M4 74H108" />
      <path className={accent} strokeWidth="10" d="M4 102H66" />
    </>
  ),
  // Schedules ticked off, with the open items outlined.
  "audit-readiness": (
    <>
      {Array.from({ length: 18 }, (_, i) => (
        <rect
          key={i}
          className={matched.includes(i) ? solid : "fill-background stroke-accent"}
          strokeWidth="2.5"
          x={6 + (i % 6) * 33}
          y={8 + Math.floor(i / 6) * 36}
          width="22"
          height="26"
        />
      ))}
    </>
  ),
  // A cash balance with its low point marked.
  "cash-flow": (
    <>
      <path className={ink} strokeDasharray="4 5" d="M4 96H196" />
      <path className={ink} strokeWidth="3" d="M4 24C40 24 60 80 100 80S160 34 196 20" />
      <path className={accent} strokeWidth="2" d="M100 80V112" />
      <circle className={solidAccent} cx="100" cy="80" r="8" />
    </>
  ),
  // Scattered entries pass through one checkpoint and come out in order.
  "ai-finance": (
    <>
      <path className={ink} d="M18 20L92 60M40 50L92 60M12 78L92 60M48 104L92 60" />
      <path className={accent} strokeWidth="3" d="M108 60H132" />
      <g className={solid}>
        <circle cx="18" cy="20" r="6" />
        <circle cx="40" cy="50" r="6" />
        <circle cx="12" cy="78" r="6" />
        <circle cx="48" cy="104" r="6" />
      </g>
      <circle className={solidAccent} cx="100" cy="60" r="12" />
      <path className={ink} strokeWidth="9" d="M140 24H196M140 48H196M140 72H196M140 96H196" />
    </>
  ),
};

export function ServiceGlyph({ id, className = "" }: { id: ServiceId; className?: string }) {
  return (
    <svg viewBox="0 0 200 120" fill="none" strokeWidth="2" aria-hidden="true" focusable="false" className={className}>
      {glyphs[id]}
    </svg>
  );
}
