/**
 * Signature visual: bars that become a range of possible futures.
 * It is decorative. The shapes are not data, so there are no labels or values.
 */
export const bars = [41, 52, 46, 62, 56, 73, 67, 85, 78, 97, 91, 109];
export const forecastBars = [118, 125, 134, 143, 154, 162];

const STEP = 66;
export const BASE = 360;
export const x = (index: number) => 24 + index * STEP;

const line = "M0 312 C 90 297, 130 307, 210 291 S 350 273, 430 266 S 600 241, 680 227 S 760 213, 800 203";

const themes = {
  light: {
    grid: "stroke-border",
    bar: "fill-primary",
    forecast: "fill-background stroke-primary",
    line: "stroke-accent",
    fan: "fill-accent",
    node: "fill-accent stroke-background",
  },
  dark: {
    grid: "stroke-border-on-dark",
    bar: "fill-border-on-dark",
    forecast: "fill-primary-dark stroke-border-on-dark",
    line: "stroke-accent-on-dark",
    fan: "fill-accent-on-dark",
    node: "fill-accent-on-dark stroke-primary-dark",
  },
} as const;

export function ChartMotif({
  tone = "light",
  className = "",
}: {
  tone?: keyof typeof themes;
  className?: string;
}) {
  const theme = themes[tone];
  return (
    <svg
      viewBox="0 0 1200 360"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={`block w-full ${className}`}
    >
      <path className={theme.grid} d="M0 60H1200M0 135H1200M0 210H1200M0 285H1200" />
      {bars.map((height, i) => (
        <rect key={i} className={theme.bar} x={x(i)} y={BASE - height} width="30" height={height} />
      ))}
      {forecastBars.map((height, i) => (
        <rect
          key={i}
          className={theme.forecast}
          x={x(i + bars.length)}
          y={BASE - height}
          width="30"
          height={height + 4}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      ))}
      <g className={`motif-fan ${theme.fan}`}>
        <path opacity="0.14" d="M800 203 C 930 175, 1060 136, 1200 111 V 231 C 1060 213, 930 207, 800 203Z" />
        <path opacity="0.2" d="M800 203 C 930 181, 1060 154, 1200 137 V 195 C 1060 189, 930 195, 800 203Z" />
      </g>
      <path className={`motif-line ${theme.line}`} d={line} pathLength="1" strokeWidth="4" />
      <path
        className={`motif-fan ${theme.line}`}
        d="M800 203 C 930 188, 1060 172, 1200 164"
        strokeWidth="3"
        strokeDasharray="10 9"
      />
      <circle className={theme.node} cx="800" cy="203" r="10" strokeWidth="4" />
    </svg>
  );
}
