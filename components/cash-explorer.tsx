"use client";

import { useId, useState, type PointerEvent } from "react";
import { cashExplorer } from "@/content/home";
import { WEEKS, currentPlan, formatDollars, lowestPoint, projectCash, type Scenario } from "@/lib/cash-flow";

// The scale is fixed so the line moves, not the axis. It fits every slider position.
const TOP = 200_000;
const BOTTOM = -200_000;
const ticks = [200_000, 100_000, 0, -100_000, -200_000];
const weekLabels = [0, 4, 8, 13];

const xAt = (week: number) => (week / WEEKS) * 100;
const yAt = (amount: number) => ((TOP - amount) / (TOP - BOTTOM)) * 100;
const toPath = (balances: readonly number[]) =>
  `M${balances.map((amount, week) => `${xAt(week).toFixed(2)} ${yAt(amount).toFixed(2)}`).join("L")}`;
const weekName = (week: number) => (week === 0 ? "Today" : `Week ${week}`);

const planBalances = projectCash(currentPlan);

function Slider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-primary-foreground">
          {label}
        </label>
        <span aria-hidden="true" className="shrink-0 font-semibold text-accent-on-dark tabular-nums">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

function describe(scenario: Scenario, balances: readonly number[]) {
  const shortWeek = balances.findIndex((amount) => amount < 0);
  const low = lowestPoint(balances);
  if (shortWeek > 0) return cashExplorer.messages.short(shortWeek);
  if (scenario.salesChange > 0 && scenario.delayWeeks === 0 && low.amount < lowestPoint(planBalances).amount) return cashExplorer.messages.growth;
  if (low.amount < 60_000) return cashExplorer.messages.tight;
  return cashExplorer.messages.steady;
}

export function CashExplorer() {
  const [scenario, setScenario] = useState<Scenario>(cashExplorer.start);
  const [hovered, setHovered] = useState<number | null>(null);

  const balances = projectCash(scenario);
  const low = lowestPoint(balances);
  const end = balances.at(-1) ?? 0;
  const marked = hovered ?? low.week;
  const set = (change: Partial<Scenario>) => setScenario((previous) => ({ ...previous, ...change }));

  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const week = Math.round(((event.clientX - box.left) / box.width) * WEEKS);
    setHovered(Math.min(WEEKS, Math.max(0, week)));
  };

  const { delayWeeks, salesChange, hires } = scenario;
  const line = toPath(balances);

  return (
    <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <div>
        <div className="grid gap-3 lg:gap-7">
          <Slider
            label={cashExplorer.sliders.delay}
            value={delayWeeks}
            display={delayWeeks === 0 ? "No change" : `${delayWeeks} ${delayWeeks === 1 ? "week" : "weeks"}`}
            min={0}
            max={4}
            step={1}
            onChange={(value) => set({ delayWeeks: value })}
          />
          <Slider
            label={cashExplorer.sliders.sales}
            value={salesChange}
            display={salesChange === 0 ? "No change" : `${salesChange > 0 ? "+" : "−"}${Math.abs(salesChange)}%`}
            min={-20}
            max={30}
            step={5}
            onChange={(value) => set({ salesChange: value })}
          />
          <Slider
            label={cashExplorer.sliders.hires}
            value={hires}
            display={hires === 0 ? "None" : `${hires} ${hires === 1 ? "person" : "people"}`}
            min={0}
            max={5}
            step={1}
            onChange={(value) => set({ hires: value })}
          />
        </div>
        <button
          type="button"
          onClick={() => setScenario(currentPlan)}
          className="mt-1 inline-flex min-h-11 items-center font-semibold text-accent-on-dark underline underline-offset-4 hover:decoration-2"
        >
          {cashExplorer.reset}
        </button>
      </div>

      <div>
        <dl className="grid grid-cols-2 gap-6 border-t border-border-on-dark pt-5">
          <div>
            <dt className="text-base">Lowest cash, {low.week === 0 ? "today" : `week ${low.week}`}</dt>
            <dd className="font-display text-2xl font-semibold text-primary-foreground md:text-3xl">
              {formatDollars(low.amount)}
            </dd>
          </div>
          <div>
            <dt className="text-base">Cash after 13 weeks</dt>
            <dd className="font-display text-2xl font-semibold text-primary-foreground md:text-3xl">
              {formatDollars(end)}
            </dd>
          </div>
        </dl>
        <p aria-live="polite" className="mt-4 min-h-[3.2em] text-primary-foreground">
          {describe(scenario, balances)}
        </p>

        <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1 text-base">
          <li className="flex items-center gap-2.5">
            <svg width="28" height="4" aria-hidden="true" className="stroke-accent-on-dark">
              <path d="M0 2H28" strokeWidth="3" />
            </svg>
            Your scenario
          </li>
          <li className="flex items-center gap-2.5">
            <svg width="28" height="4" aria-hidden="true" className="stroke-context-on-dark">
              <path d="M0 2H28" strokeWidth="2" strokeDasharray="5 4" />
            </svg>
            Current plan
          </li>
        </ul>

        {/* The table below carries the same numbers for people who can't use the chart. */}
        <div aria-hidden="true" className="mt-4 pb-8 pl-16 text-sm tabular-nums">
          <div
            className="relative h-52 touch-pan-y md:h-80"
            onPointerMove={onPointer}
            onPointerDown={onPointer}
            onPointerLeave={() => setHovered(null)}
          >
            {ticks.map((tick) => (
              <div
                key={tick}
                className={`absolute inset-x-0 border-t ${tick === 0 ? "border-muted-on-dark" : "border-border-on-dark"}`}
                style={{ top: `${yAt(tick)}%` }}
              >
                <span className="absolute right-full -translate-y-1/2 pr-3 whitespace-nowrap">
                  {tick === 0 ? "$0" : `${tick < 0 ? "−" : ""}$${Math.abs(tick) / 1000}K`}
                </span>
              </div>
            ))}
            {weekLabels.map((week) => (
              <span
                key={week}
                className={`absolute top-full pt-2 whitespace-nowrap ${week === 0 ? "" : week === WEEKS ? "-translate-x-full" : "-translate-x-1/2"}`}
                style={{ left: `${xAt(week)}%` }}
              >
                {weekName(week)}
              </span>
            ))}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-0 size-full overflow-visible"
            >
              <path className="fill-accent-on-dark" opacity="0.12" d={`${line}L100 ${yAt(0)}L0 ${yAt(0)}Z`} />
              <path
                className="stroke-context-on-dark"
                d={toPath(planBalances)}
                strokeWidth="2"
                strokeDasharray="5 4"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="stroke-accent-on-dark"
                d={line}
                strokeWidth="3"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <Dot week={marked} amount={balances[marked] ?? 0} />
            {hovered === null ? null : (
              <>
                <div
                  className="pointer-events-none absolute inset-y-0 border-l border-muted-on-dark"
                  style={{ left: `${xAt(hovered)}%` }}
                />
                <div
                  className={`pointer-events-none absolute rounded-md bg-surface px-3 py-2 whitespace-nowrap text-text ${(balances[hovered] ?? 0) > 0 ? "bottom-2" : "top-2"} ${hovered > WEEKS / 2 ? "-translate-x-[calc(100%+0.75rem)]" : "translate-x-3"}`}
                  style={{ left: `${xAt(hovered)}%` }}
                >
                  <p className="font-semibold text-primary">{weekName(hovered)}</p>
                  <p>Your scenario: {formatDollars(balances[hovered] ?? 0)}</p>
                  <p>Current plan: {formatDollars(planBalances[hovered] ?? 0)}</p>
                </div>
              </>
            )}
          </div>
        </div>

        <details className="group mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-accent-on-dark underline underline-offset-4">
            See the numbers
          </summary>
          <table className="mt-3 w-full text-left text-base tabular-nums">
            <caption className="sr-only">Cash at the end of each week</caption>
            <thead>
              <tr className="border-b border-muted-on-dark text-primary-foreground">
                <th scope="col" className="py-2 font-semibold">Week</th>
                <th scope="col" className="py-2 text-right font-semibold">Your scenario</th>
                <th scope="col" className="py-2 text-right font-semibold">Current plan</th>
              </tr>
            </thead>
            <tbody>
              {balances.map((amount, week) => (
                <tr key={week} className="border-b border-border-on-dark">
                  <th scope="row" className="py-1.5 font-normal">{week === 0 ? "Today" : week}</th>
                  <td className="py-1.5 text-right text-primary-foreground">{formatDollars(amount)}</td>
                  <td className="py-1.5 text-right">{formatDollars(planBalances[week] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </div>
  );
}

function Dot({ week, amount }: { week: number; amount: number }) {
  return (
    <span
      className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary-dark bg-accent-on-dark"
      style={{ left: `${xAt(week)}%`, top: `${yAt(amount)}%` }}
    />
  );
}
