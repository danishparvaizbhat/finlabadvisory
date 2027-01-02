"use client";

import { useEffect, useRef, useState } from "react";
import { BASE, bars, forecastBars, x } from "./chart-motif";

/**
 * The chart motif with depth. It is decorative, so there are no labels or values.
 *
 * Everything is drawn in one-point perspective. A plane at a given depth is the
 * front plane scaled towards the vanishing point, so moving that point with the
 * mouse shifts the view without exposing the edges of the drawing.
 */
type Point = readonly [number, number];

const REST: Point = [520, -90];
const REACH: Point = [420, 90];
const BAR_WIDTH = 30;
const BAR_BACK = 0.94;
const WALL = 0.82;
// Lifts the line clear of the tops of the bars.
const LIFT = 30;

const round = (value: number) => Math.round(value * 10) / 10;

const bezier = (a: Point, b: Point, c: Point, d: Point, t: number): Point => {
  const u = 1 - t;
  const at = (i: 0 | 1) => u ** 3 * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t ** 3 * d[i];
  return [at(0), at(1) - LIFT];
};

// The same curve as the flat motif, as points so it can become a ribbon.
const curves: readonly (readonly [Point, Point, Point, Point])[] = [
  [[0, 312], [90, 297], [130, 307], [210, 291]],
  [[210, 291], [290, 275], [350, 273], [430, 266]],
  [[430, 266], [510, 259], [600, 241], [680, 227]],
  [[680, 227], [760, 213], [760, 213], [800, 203]],
];
const linePoints: readonly Point[] = [
  // Starts off screen so the end of the ribbon never shows.
  [-160, 318 - LIFT],
  ...curves.flatMap((curve, i) =>
  Array.from({ length: 9 }, (_, step) => step / 8)
    .slice(i === 0 ? 0 : 1)
    .map((t) => bezier(...curve, t)),
  ),
];
const futurePoints = Array.from({ length: 9 }, (_, step) =>
  bezier([800, 203], [930, 188], [1060, 172], [1200, 164], step / 8),
);

const allBars = [
  ...bars.map((height, i) => ({ height, left: x(i), forecast: false, order: i })),
  ...forecastBars.map((height, i) => ({ height, left: x(i + bars.length), forecast: true, order: i + bars.length })),
]
  // Bars nearest the middle overlap the sides of those further out.
  .sort((a, b) => Math.abs(b.left - 600) - Math.abs(a.left - 600));

const path = (points: readonly Point[]) => `M${points.map(([px, py]) => `${round(px)} ${round(py)}`).join("L")}`;

export function HeroChart({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const [eye, setEye] = useState<Point>(REST);

  useEffect(() => {
    const area = svg.current?.closest("section");
    const canMove = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!area) return;

    let frame = 0;
    let current = REST;
    let target = REST;

    const step = () => {
      const next: Point = [current[0] + (target[0] - current[0]) * 0.09, current[1] + (target[1] - current[1]) * 0.09];
      const settled = Math.hypot(target[0] - next[0], target[1] - next[1]) < 0.5;
      current = settled ? target : next;
      setEye(current);
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const moveTo = (point: Point) => {
      target = point;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (event: PointerEvent) => {
      if (!canMove.matches) return;
      const box = area.getBoundingClientRect();
      const across = (event.clientX - box.left) / box.width - 0.5;
      const down = (event.clientY - box.top) / box.height - 0.5;
      moveTo([REST[0] + across * 2 * REACH[0], REST[1] + down * 2 * REACH[1]]);
    };
    const onLeave = () => moveTo(REST);

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const at = (px: number, py: number, scale: number): Point => [
    eye[0] + (px - eye[0]) * scale,
    eye[1] + (py - eye[1]) * scale,
  ];
  const ribbon = (points: readonly Point[]) =>
    `${path([...points, ...points.map(([px, py]) => at(px, py, BAR_BACK)).reverse()])}Z`;

  const wall = [60, 135, 210, 285, BASE].map((y) => path([at(-400, y, WALL), at(1600, y, WALL)])).join("");
  const floor = Array.from({ length: 19 }, (_, i) => -300 + i * 100)
    .map((px) => path([[px, BASE], at(px, BASE, WALL)]))
    .join("");

  return (
    <svg
      ref={svg}
      viewBox="0 0 1200 360"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={`block w-full ${className}`}
    >
      <path className="stroke-border" d={wall + floor} />
      {allBars.map(({ height, left, forecast, order }) => {
        const right = left + BAR_WIDTH;
        const top = BASE - height;
        const edge = eye[0] > left + BAR_WIDTH / 2 ? right : left;
        const sideVisible = eye[0] > right || eye[0] < left;
        const side = `${path([[edge, BASE], [edge, top], at(edge, top, BAR_BACK), at(edge, BASE, BAR_BACK)])}Z`;
        const lid = `${path([[left, top], [right, top], at(right, top, BAR_BACK), at(left, top, BAR_BACK)])}Z`;
        const front = `${path([[left, BASE + 4], [left, top], [right, top], [right, BASE + 4]])}Z`;
        const dashed = { strokeWidth: 1.5, strokeDasharray: "4 4", strokeLinejoin: "round" as const };
        return (
          <g key={order} className="motif-bar" style={{ animationDelay: `${order * 45}ms` }}>
            {forecast ? (
              <g className="fill-background stroke-primary" {...dashed}>
                {sideVisible ? <path d={side} /> : null}
                <path d={lid} />
                <path d={front} />
              </g>
            ) : (
              <>
                {sideVisible ? <path className="fill-primary-dark" d={side} /> : null}
                <path className="fill-accent" d={lid} />
                <path className="fill-primary" d={front} />
              </>
            )}
          </g>
        );
      })}
      <g className="motif-fan fill-accent" transform={`translate(0 ${-LIFT})`}>
        <path opacity="0.14" d="M800 203 C 930 175, 1060 136, 1200 111 V 231 C 1060 213, 930 207, 800 203Z" />
        <path opacity="0.2" d="M800 203 C 930 181, 1060 154, 1200 137 V 195 C 1060 189, 930 195, 800 203Z" />
      </g>
      <path className="motif-fan fill-accent" opacity="0.35" d={ribbon(linePoints)} />
      <path className="motif-line stroke-accent" d={path(linePoints)} pathLength="1" strokeWidth="4" />
      <path className="motif-fan stroke-accent" d={path(futurePoints)} strokeWidth="3" strokeDasharray="10 9" />
      <circle className="fill-accent stroke-background" cx="800" cy={203 - LIFT} r="11" strokeWidth="4" />
    </svg>
  );
}
