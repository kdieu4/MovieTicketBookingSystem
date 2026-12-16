"use client";

import * as React from "react";
import { mount } from "@/lib/fabricui/mount";
import { LineChart as LineChartEngine, BarChart as BarChartEngine } from "@/lib/fabricui/chart-engine";
import { GooSlide } from "@/lib/fabricui/goo-slide";
import "./theme.css";
import "./chart.css";

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/** One line of a LineChart. Colours go on the marks only (line, dots, keys), never on text. */
export type ChartSeries = {
  name: string;
  values: number[];
  /** The line's colour (and its dots' and keys'). */
  color: string;
  /** A left-to-right gradient along the line (and its fill): [start, end]. */
  gradient?: [string, string];
  /** A dithered fill under the line. */
  area?: boolean;
  /** Line width, px. Default 2. */
  width?: number;
};

type PlotProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "title" | "role" | "tabIndex">;

export type LineChartProps = PlotProps & {
  /** One per point: Dates (shown as "Nov 30" / "Nov") or strings. */
  labels: (Date | string)[];
  series: ChartSeries[];
  /** How a value reads (readouts, and the hidden table). */
  format?: (v: number) => string;
  /** How a value reads on the y pills. Defaults to `format`. */
  axis?: (v: number) => string;
  /** Which points get a date pill: five spread out ("days"), each month's first ("months"), or every one. */
  ticks?: "days" | "months" | "all";
  /** A popup riding above the point, always shown ("callouts"), or one tooltip while hovering. */
  readout?: "callouts" | "tooltip";
  /** A dithered aura behind the lines, round the crosshair. */
  glow?: boolean;
  /** What the chart shows, for screen readers. */
  title?: string;
};

/**
 * Line / area chart. Smooth lines that never overshoot, values and dates in
 * small pills, a dithered fill under an area series, a crosshair that snaps
 * to the nearest point with ringed dots on every line, and a popup or a
 * tooltip. New `labels` / `series` glide in. ← / → move the crosshair.
 * Pass the same arrays (memoised) unless the data has really changed.
 */
export function LineChart({ labels, series, format, axis, ticks = "days", readout = "tooltip", glow = false, title = "Chart", className, ...props }: LineChartProps) {
  const el = React.useRef<HTMLDivElement>(null);
  const engine = React.useRef<LineChartEngine | null>(null);
  const latest = React.useRef({ labels, series, format, axis });
  useIsoLayoutEffect(() => { latest.current = { labels, series, format, axis }; });

  useIsoLayoutEffect(() => {
    const { labels, series } = latest.current;
    const m = mount(() => new LineChartEngine(el.current!, {
      labels,
      series,
      format: v => (latest.current.format ?? (x => String(x)))(v),
      axis: v => (latest.current.axis ?? latest.current.format ?? (x => String(x)))(v),
      ticks,
      readout,
      glow,
      title,
    }));
    engine.current = m.instance;
    return () => { m.dispose(); engine.current = null; };
  }, [ticks, readout, glow, title]);

  // new data: the lines glide to it
  useIsoLayoutEffect(() => {
    const e = engine.current;
    if (!e || (e.labels === labels && e.series === series)) return;
    e.set({ labels, series });
  }, [labels, series]);

  return <div ref={el} className={cx("fui fui-chart ch-plot", className)} tabIndex={0} role="figure" aria-label={title} {...props} />;
}

export type BarChartProps = PlotProps & {
  labels: string[];
  values: number[];
  /** The bars' colour. */
  color?: string;
  /** What a value is, in the tooltip ("Signups"). */
  name?: string;
  format?: (v: number) => string;
  /** The y pills. Defaults to `format`. */
  axis?: (v: number) => string;
  /** What the chart shows, for screen readers. */
  title?: string;
};

/**
 * Bar chart. The bars grow from the baseline one after another when it first
 * shows; the hovered bar takes the dither inside it, the others dim, and a
 * compact tooltip sits just above it. ← / → move between bars.
 */
export function BarChart({ labels, values, color = "#338ced", name = "Value", format, axis, title = "Chart", className, ...props }: BarChartProps) {
  const el = React.useRef<HTMLDivElement>(null);
  const fmt = React.useRef({ format, axis });
  useIsoLayoutEffect(() => { fmt.current = { format, axis }; });

  useIsoLayoutEffect(() => {
    const m = mount(() => new BarChartEngine(el.current!, {
      labels,
      values,
      color,
      name,
      format: v => (fmt.current.format ?? (x => String(x)))(v),
      axis: v => (fmt.current.axis ?? fmt.current.format ?? (x => String(x)))(v),
      title,
    }));
    return () => m.dispose();
  }, [labels, values, color, name, title]);

  return <div ref={el} className={cx("fui fui-chart ch-plot", className)} tabIndex={0} role="figure" aria-label={title} {...props} />;
}

// ---------------------------------------------------------------- the card

/** The card a chart sits in: a header (ChartHeader), then the chart. */
export function ChartCard({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cx("fui fui-chart ch-card", className)} {...props} />;
}

/** The card's head: title, figure and delta or legend on the left; a ChartRange on the right. */
export function ChartHeader({ className, ...props }: React.ComponentProps<"header">) {
  return <header className={cx("ch-head", className)} {...props} />;
}

export function ChartTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cx("ch-title", className)} {...props} />;
}

/** The big number. `hero` makes it larger. Put a unit in a <small>. */
export function ChartFigure({ hero, className, ...props }: React.ComponentProps<"p"> & { hero?: boolean }) {
  return <p className={cx("ch-figure", hero && "ch-figure--hero", className)} {...props} />;
}

/** The change, in a green pill with an arrow, then what it's against. */
export function ChartDelta({ value, className, children, ...props }: React.ComponentProps<"p"> & { value: React.ReactNode }) {
  return (
    <p className={cx("ch-delta", className)} {...props}>
      <b><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 7L6 18" /><path d="M11 6.13151C11 6.13151 16.6335 5.65662 17.4885 6.51153C18.3434 7.36645 17.8684 13 17.8684 13" /></svg>{value}</b>
      {children}
    </p>
  );
}

/** A short colour key per series; the names stay in text colours. */
export function ChartLegend({ items, className, ...props }: React.ComponentProps<"ul"> & { items: { name: string; color: string }[] }) {
  return (
    <ul className={cx("ch-legend", className)} aria-label="Legend" {...props}>
      {items.map(s => <li key={s.name}><i style={{ background: s.color }} />{s.name}</li>)}
    </ul>
  );
}

export type ChartRangeProps<T extends string | number> = {
  options: { value: T; label: string }[];
  /** The chosen one (controlled). */
  value?: T;
  /** The starting one when uncontrolled. Defaults to the first. */
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  /** The group's label, for screen readers. */
  label?: string;
  className?: string;
};

/** A small segmented control (7D / 30D / 90D): the library's Segmented, compact. Its pill
 *  moves the same gooey way (goo-slide.js) and looks the same in both themes. */
export function ChartRange<T extends string | number>({ options, value, defaultValue, onValueChange, label = "Range", className }: ChartRangeProps<T>) {
  const [own, setOwn] = React.useState<T>(defaultValue ?? options[0].value);
  const cur = value ?? own;
  const idx = options.findIndex(o => o.value === cur);
  const root = React.useRef<HTMLDivElement>(null);
  const pill = React.useRef<HTMLSpanElement>(null);
  const slide = React.useRef<GooSlide | null>(null);
  // before it's measured (a server render): the buttons are 42px apart
  const [x0] = React.useState(() => 3 + Math.max(0, idx) * 42);
  const first = React.useRef(true);
  useIsoLayoutEffect(() => {
    slide.current ??= new GooSlide(pill.current!, { axis: "x", keepCross: true });
    const b = root.current!.querySelectorAll("button")[idx];
    if (b) slide.current.to(b, first.current);   // instant the first time, then it glides
    first.current = false;
  }, [idx]);
  React.useEffect(() => () => cancelAnimationFrame(slide.current?.raf ?? 0), []);
  return (
    <div ref={root} className={cx("ch-range", className)} role="group" aria-label={label}>
      <span ref={pill} className="ch-range__pill" aria-hidden="true" style={{ transform: `translateX(${x0}px)` }} />
      {options.map(o => (
        <button
          key={String(o.value)}
          type="button"
          data-value={o.value}
          aria-pressed={o.value === cur}
          onClick={() => {
            if (o.value === cur) return;
            setOwn(o.value);
            onValueChange?.(o.value);
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
