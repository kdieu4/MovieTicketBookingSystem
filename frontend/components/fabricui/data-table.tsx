"use client";

import * as React from "react";
import { mount } from "@/lib/fabricui/mount";
import { DataTable as Engine } from "@/lib/fabricui/data-table-engine";
import { start } from "@/lib/fabricui/skeleton-engine";
import { weave } from "@/lib/fabricui/avatar-engine";
import "./button.css";
import "./checkbox.css";
import "./skeleton.css";
import "./badge.css";
import "./avatar.css";
import "./data-table.css";

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export type DataTableColumn<R> = {
  key: string;
  /** The header (none for an actions column). */
  label?: string;
  /** A CSS width ("36%", "52px"). */
  width?: string;
  align?: "end";
  /** Sort by this: click the header for ascending, again for descending, again for none. */
  sort?: (row: R) => string | number;
  /** The cell, as HTML. Escape anything that came from users. */
  html: (row: R) => string;
  /** The cell's placeholder while loading: "person" (avatar and two lines), "badge", "none"; a line by default. */
  skeleton?: "person" | "badge" | "none";
};

export type DataTableProps<R> = {
  rows: R[];
  columns: DataTableColumn<R>[];
  rowId?: (row: R) => string | number;
  pageSize?: number;
  /** A checkbox column, with select-all for the page. */
  selectable?: boolean;
  /** Does a row match the search? (used by ref.search(q)) */
  search?: (row: R, query: string) => boolean;
  /** A short load (skeletons, with the dither glint) on page and sort changes, in ms. */
  loadMs?: number;
  /** What shows when nothing matches: HTML strings. */
  empty?: (query: string) => { icon?: string; title: string; sub?: string; action?: string };
  /** The footer's left side, as HTML (default: "1–6 of 24"). */
  summary?: (view: R[], from: number, to: number) => string;
  /** Called with the selected rows' ids. */
  onSelect?: (ids: (string | number)[]) => void;
  /** Called after rows are drawn (to wire up anything in them). Avatars with data-weave get their weave by themselves. */
  onRender?: (tbody: HTMLTableSectionElement) => void;
  /** The bar above the table: a title, a search field, buttons. */
  toolbar?: React.ReactNode;
  /** Goes after the table (a bar of actions for selected rows, say). */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export type DataTableHandle = {
  search: (query: string) => void;
  select: (ids: (string | number)[]) => void;
  /** Show skeletons for ms, then the rows (around a fetch). */
  load: (ms?: number) => void;
  /** Draw the rows again (after you changed one in place). */
  render: () => void;
  readonly selected: Set<string | number>;
};

/**
 * Data table. Rows of records to sort, search, select and page through.
 * While a page or sort loads, the rows are skeletons and one dither glint
 * sweeps the whole table; the current page's highlight slides between numbers
 * like a drop. No borders: hairline row dividers and a quiet hover.
 */
function DataTableInner<R>(props: DataTableProps<R>, ref: React.ForwardedRef<DataTableHandle>) {
  const { rows, toolbar, children, className, style } = props;
  const body = React.useRef<HTMLDivElement>(null);
  const engine = React.useRef<Engine | null>(null);
  const cbs = React.useRef(props);
  useIsoLayoutEffect(() => { cbs.current = props; });

  useIsoLayoutEffect(() => {
    const stop = start();   // the loading glint
    const p = cbs.current;
    // only what was given: anything left out keeps the engine's default
    const given = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
    const m = mount(() => new Engine(body.current!, given({
      rows: p.rows,
      columns: p.columns,
      rowId: p.rowId,
      pageSize: p.pageSize,
      selectable: p.selectable,
      search: p.search,
      loadMs: p.loadMs,
      empty: p.empty,
      summary: p.summary,
      onSelect: (ids: (string | number)[]) => cbs.current.onSelect?.(ids),
      onRender: (tbody: HTMLTableSectionElement) => {
        tbody.querySelectorAll<HTMLElement>(".avatar[data-weave]").forEach(a => weave(a));
        cbs.current.onRender?.(tbody);
      },
    })));
    engine.current = m.instance;
    return () => { engine.current = null; m.dispose(); stop(); };
  }, []);

  // the latest options (read on the next draw); a new pageSize draws now
  useIsoLayoutEffect(() => {
    const e = engine.current;
    if (!e) return;
    const p = cbs.current;
    const pageSize = e.o.pageSize;
    for (const [k, v] of Object.entries({ columns: p.columns, search: p.search, empty: p.empty, summary: p.summary, pageSize: p.pageSize, rowId: p.rowId }))
      if (v !== undefined) (e.o as Record<string, unknown>)[k] = v;
    if (e.o.pageSize !== pageSize) e.render();
  });

  // new rows: drawn again (selection kept for rows still there)
  const first = React.useRef(true);
  useIsoLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    engine.current?.setRows(rows);
  }, [rows]);

  React.useImperativeHandle(ref, () => ({
    search: q => engine.current?.search(q),
    select: ids => engine.current?.select(ids),
    load: ms => engine.current?.load(ms),
    render: () => engine.current?.render(),
    get selected() { return engine.current?.selected ?? new Set(); },
  }), []);

  return (
    <div className={["fui fui-data-table fui-checkbox fui-skeleton fui-badge fui-avatar dt", className].filter(Boolean).join(" ")} style={style}>
      {toolbar && <div className="dt__bar">{toolbar}</div>}
      <div ref={body} className="dt__body" />
      {children}
    </div>
  );
}

export const DataTable = React.forwardRef(DataTableInner) as <R>(props: DataTableProps<R> & { ref?: React.Ref<DataTableHandle> }) => React.ReactElement;
