/*
 * data-table-engine.js — DataTable: sorting, searching, selecting and paging a
 * list of records into a .dt__body (see data-table.css). From table.js. Uses
 * checkbox.css for row selection, skeleton-engine.js for the loading glint,
 * goo-slide.js for the pager. Added for React: destroy().
 *
 *   const table = new DataTable(el, {
 *     rows,                                   // your records
 *     rowId: r => r.id,
 *     columns: [
 *       { key: "name", label: "Name", width: "34%", sort: r => r.name, html: r => `…`, skeleton: "person" },
 *       { key: "amount", label: "Amount", align: "end", sort: r => r.cents, html: r => `…` },
 *       { key: "more", width: "48px", html: r => `…` },   // no label, no sort
 *     ],
 *     pageSize: 6,
 *     selectable: true,                       // a checkbox column, select-all for the page
 *     search: (row, query) => true/false,     // used by table.search(query)
 *     loadMs: 420,                            // a short load (skeletons) on page and sort changes
 *     empty: query => ({ title, sub, action }),
 *     summary: view => "…",                  // the footer's left side (default: "1–6 of 24")
 *     onSelect: ids => …,
 *     onRender: tbody => …,                   // after rows are drawn (wire up buttons, avatars)
 *   });
 *   table.setRows(rows) · table.search(q) · table.select(ids) · table.load(ms) · table.selected
 */
import { GooSlide } from "./goo-slide";

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export class DataTable {
  static ICON = {
    sort: `<path d="M17.9998 15C17.9998 15 13.5809 9.00001 11.9998 9C10.4187 8.99999 5.99985 15 5.99985 15" />`,
    prev: `<path d="M15 6C15 6 9.00001 10.4189 9 12C8.99999 13.5812 15 18 15 18" />`,
    next: `<path d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18" />`,
    tick: `<path pathLength="1" d="M5 14L8.5 17.5L19 6.5" />`,
  };

  /**
   * @param {HTMLElement} el  the .dt__body
   * @param {any} opts  the options above
   */
  constructor(el, opts) {
    this.el = el;
    this.o = Object.assign({ pageSize: 8, rowId: r => r.id, loadMs: 0, selectable: false }, opts);
    this.rows = this.o.rows || [];
    this.sortKey = null;
    this.dir = 1;
    this.page = 0;
    this.query = "";
    this.selected = new Set();
    this.loading = false;
    this.reduce = matchMedia("(prefers-reduced-motion: reduce)");
    this.#build();
    this.render();
  }

  // ---------------------------------------------------------------- public

  destroy() { clearTimeout(this.loadT); cancelAnimationFrame(this.pill.raf); }

  setRows(rows) {
    this.rows = rows;
    const ids = new Set(rows.map(this.o.rowId));
    let pruned = false;
    for (const id of this.selected) if (!ids.has(id)) { this.selected.delete(id); pruned = true; }
    this.render();
    if (pruned) this.#selectionChanged();
  }
  search(q) {
    this.query = q.trim();
    this.page = 0;
    this.render();
  }
  select(ids) { this.selected = new Set(ids); this.render(); this.#selectionChanged(); }
  /** Show skeletons for `ms`, then the rows (a fetch). */
  load(ms = this.o.loadMs) {
    clearTimeout(this.loadT);
    if (!ms) return this.render();
    this.loading = true;
    this.render();
    this.loadT = setTimeout(() => { this.loading = false; this.render(); }, ms);
  }

  /** The rows that match the search, sorted. */
  get view() {
    let v = this.query && this.o.search ? this.rows.filter(r => this.o.search(r, this.query)) : this.rows.slice();
    const col = this.o.columns.find(c => c.key === this.sortKey);
    if (col) {
      v.sort((a, b) => {
        const x = col.sort(a), y = col.sort(b);
        return (typeof x === "string" ? x.localeCompare(y) : x - y) * this.dir;
      });
    }
    return v;
  }

  // ---------------------------------------------------------------- building

  #build() {
    const { columns, selectable } = this.o, svg = (d, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    this.el.innerHTML = `
      <div class="dt__clip" data-skeleton-area>
        <table class="dt__table">
          <colgroup>${selectable ? `<col style="width:44px" />` : ""}${columns.map(c => `<col${c.width ? ` style="width:${c.width}"` : ""} />`).join("")}</colgroup>
          <thead><tr>
            ${selectable ? `<th class="dt__check" scope="col">${DataTable.checkbox("Select all on this page")}</th>` : ""}
            ${columns.map(c => `<th scope="col" data-key="${c.key}"${c.align ? ` data-align="${c.align}"` : ""}>${
              c.sort ? `<button class="dt__sort" type="button">${c.label}${svg(DataTable.ICON.sort)}</button>`
                : c.label ? c.label : `<span class="sr-only">Actions</span>`}</th>`).join("")}
          </tr></thead>
          <tbody></tbody>
        </table>
        <div class="dt__foot">
          <span class="dt__summary" aria-live="polite"></span>
          <nav class="dt__pager" aria-label="Pages">
            <button class="dt__step" type="button" data-step="-1" aria-label="Previous page">${svg(DataTable.ICON.prev)}</button>
            <div class="dt__pages"><span class="dt__pill" aria-hidden="true"></span></div>
            <button class="dt__step" type="button" data-step="1" aria-label="Next page">${svg(DataTable.ICON.next)}</button>
          </nav>
        </div>
      </div>`;
    this.tbody = this.el.querySelector("tbody");
    this.all = this.el.querySelector("thead .gc__input");
    this.pages = this.el.querySelector(".dt__pages");
    this.pill = new GooSlide(this.el.querySelector(".dt__pill"), { axis: "x" });

    // sort: none → ascending → descending → none
    this.el.querySelectorAll(".dt__sort").forEach(b => b.addEventListener("click", () => {
      const key = b.closest("th").dataset.key;
      if (this.sortKey !== key) { this.sortKey = key; this.dir = 1; }
      else if (this.dir === 1) this.dir = -1;
      else this.sortKey = null;
      this.page = 0;
      this.load();
    }));
    // pages
    this.el.querySelector(".dt__pager").addEventListener("click", e => {
      const step = e.target.closest("[data-step]"), num = e.target.closest("[data-page]");
      const n = step ? this.page + +step.dataset.step : num ? +num.dataset.page : null;
      if (n === null || n === this.page || n < 0 || n >= this.pageCount) return;
      this.page = n;
      this.load();
    });
    // selection
    if (this.all) this.all.addEventListener("change", () => {
      const ids = this.pageRows.map(this.o.rowId);
      const on = !ids.every(id => this.selected.has(id));
      ids.forEach(id => on ? this.selected.add(id) : this.selected.delete(id));
      this.render();
      this.#selectionChanged();
    });
    this.tbody.addEventListener("change", e => {
      const input = e.target.closest(".gc__input");
      if (!input) return;
      const id = input.closest("tr").dataset.id;
      const key = this.rows.map(this.o.rowId).find(x => String(x) === id);
      if (input.checked) this.selected.add(key); else this.selected.delete(key);
      this.#syncSelection();
      this.#selectionChanged();
    });
    // clicking a row (not a control in it) toggles its checkbox
    this.tbody.addEventListener("click", e => {
      if (!this.o.selectable || e.target.closest("button, a, input, label")) return;
      const box = e.target.closest("tr")?.querySelector(".gc__input");
      if (box) { box.checked = !box.checked; box.dispatchEvent(new Event("change", { bubbles: true })); }
    });
  }

  static checkbox(label) {
    return `<span class="gc gc--sm"><input class="gc__input" type="checkbox" aria-label="${esc(label)}" /><span class="gc__box"><span class="gc__ink"></span></span>` +
      `<svg class="gc__tick" viewBox="0 0 24 24" aria-hidden="true">${DataTable.ICON.tick}</svg><span class="gc__dash"></span></span>`;
  }

  // ---------------------------------------------------------------- drawing

  render() {
    const { columns, selectable, pageSize } = this.o;
    const view = this.view;
    this.pageCount = Math.max(1, Math.ceil(view.length / pageSize));
    this.page = Math.min(this.page, this.pageCount - 1);
    this.pageRows = view.slice(this.page * pageSize, this.page * pageSize + pageSize);
    this.el.querySelectorAll("thead th[data-key]").forEach(th => {
      if (th.dataset.key === this.sortKey) th.setAttribute("aria-sort", this.dir === 1 ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
    });
    const span = columns.length + (selectable ? 1 : 0);

    if (this.loading) {
      this.tbody.innerHTML = Array.from({ length: Math.max(1, this.pageRows.length || pageSize) }, (_, i) =>
        `<tr aria-hidden="true">${selectable ? `<td class="dt__check"><span class="skeleton" style="--w:18px; --h:18px"></span></td>` : ""}${
          columns.map((c, k) => `<td${c.align ? ` data-align="${c.align}"` : ""}>${DataTable.#skeleton(c, i, k)}</td>`).join("")}</tr>`).join("");
      this.el.querySelector(".dt__clip").setAttribute("aria-busy", "true");
    } else if (!view.length) {
      const e = this.o.empty?.(this.query) || { title: "Nothing here yet" };
      this.tbody.innerHTML = `<tr class="dt__empty"><td colspan="${span}"><div class="dt__empty-in">${e.icon || ""}
        <span class="dt__empty-title">${e.title}</span>${e.sub ? `<span class="dt__empty-sub">${e.sub}</span>` : ""}${e.action || ""}</div></td></tr>`;
      this.el.querySelector(".dt__clip").removeAttribute("aria-busy");
    } else {
      this.tbody.innerHTML = this.pageRows.map(r => {
        const id = this.o.rowId(r);
        return `<tr data-id="${id}"${selectable ? ` aria-selected="${this.selected.has(id)}"` : ""}>${
          selectable ? `<td class="dt__check">${DataTable.checkbox(`Select ${r.name ?? id}`)}</td>` : ""}${
          columns.map(c => `<td${c.align ? ` data-align="${c.align}"` : ""}>${c.html(r)}</td>`).join("")}</tr>`;
      }).join("");
      if (selectable) this.tbody.querySelectorAll("tr").forEach(tr => {
        const id = this.pageRows.find(r => String(this.o.rowId(r)) === tr.dataset.id);
        tr.querySelector(".gc__input").checked = this.selected.has(this.o.rowId(id));
      });
      this.el.querySelector(".dt__clip").removeAttribute("aria-busy");
      this.o.onRender?.(this.tbody);
    }
    this.#syncSelection();
    this.#foot(view);
  }

  static #skeleton(c, row, col) {
    const w = [62, 48, 74, 55, 68, 44, 58, 70][(row * 3 + col) % 8];
    if (c.skeleton === "person") {
      return `<div class="dt__skel"><span class="skeleton skeleton--circle" style="--w:30px"></span><div class="dt__skel-lines">` +
        `<span class="skeleton skeleton--line" style="--w:${60 + w}px"></span><span class="skeleton skeleton--line" style="--w:${90 + w}px; --h:8px"></span></div></div>`;
    }
    if (c.skeleton === "none" || !c.label) return "";
    if (c.skeleton === "badge") return `<span class="skeleton" style="--w:${44 + (w % 3) * 8}px; --h:20px; display:inline-block; vertical-align:middle"></span>`;
    return `<span class="skeleton skeleton--line" style="--w:${w}%; display:inline-block; vertical-align:middle"></span>`;
  }

  #foot(view) {
    const { pageSize } = this.o, total = view.length;
    const from = total ? this.page * pageSize + 1 : 0, to = Math.min(total, (this.page + 1) * pageSize);
    this.el.querySelector(".dt__summary").innerHTML = this.o.summary ? this.o.summary(view, from, to)
      : `<b>${from}–${to}</b> / ${total}`;
    // page numbers: keep one button per page (so the pill can slide between
    // them), but show only the first, the last and the current page's neighbours
    // — a pager of a thousand rows would otherwise print a hundred buttons.
    if (this.pages.querySelectorAll(".dt__page").length !== this.pageCount) {
      this.pages.querySelectorAll(".dt__page, .dt__gap").forEach(b => b.remove());
      for (let i = 0; i < this.pageCount; i++)
        this.pages.insertAdjacentHTML("beforeend", `<button class="dt__page" type="button" data-page="${i}" aria-label="Trang ${i + 1}">${i + 1}</button>`);
      for (const side of ["start", "end"])
        this.pages.insertAdjacentHTML("beforeend", `<span class="dt__gap" data-gap="${side}" aria-hidden="true">…</span>`);
      this.pillPlaced = false;
    }
    const btns = [...this.pages.querySelectorAll(".dt__page")];
    const gaps = [...this.pages.querySelectorAll(".dt__gap")];
    const keep = new Set([0, this.pageCount - 1, this.page - 1, this.page, this.page + 1].filter(i => i >= 0 && i < this.pageCount));
    const shown = [...keep].sort((a, b) => a - b);
    const items = [];
    let prev = -1;
    for (const n of shown) {
      if (prev >= 0) {
        if (n - prev === 2) items.push(prev + 1);
        else if (n - prev > 2) items.push("gap");
      }
      items.push(n);
      prev = n;
    }
    btns.forEach(b => { b.style.display = "none"; b.style.order = "0"; b.removeAttribute("aria-current"); });
    gaps.forEach(g => { g.style.display = "none"; g.style.order = "0"; });
    let order = 0, gapIdx = 0;
    for (const it of items) {
      if (it === "gap") {
        const gap = gaps[gapIdx++];
        if (gap) { gap.style.display = ""; gap.style.order = String(order++); }
      } else {
        const b = btns[it];
        if (!b) continue;
        b.style.display = "";
        b.style.order = String(order++);
        if (it === this.page) b.setAttribute("aria-current", "page");
      }
    }
    const cur = btns[this.page];
    if (this.pill && cur) {
      // the first placing (or one the reader can't see yet) jumps; after that it slides
      const instant = !this.pillPlaced || this.reduce.matches || !this.el.offsetParent;
      this.pill.to(cur, instant);
      this.pillPlaced = this.pillPlaced || !!this.el.offsetParent;
    }
    this.el.querySelector('[data-step="-1"]').disabled = this.page === 0;
    this.el.querySelector('[data-step="1"]').disabled = this.page >= this.pageCount - 1;
    this.el.querySelector(".dt__pager").hidden = this.pageCount < 2 && !this.loading;
  }

  #syncSelection() {
    if (!this.o.selectable) return;
    this.tbody.querySelectorAll("tr[data-id]").forEach(tr => tr.setAttribute("aria-selected", String(tr.querySelector(".gc__input").checked)));
    if (this.all) {
      const ids = this.loading ? [] : this.pageRows.map(this.o.rowId);
      const n = ids.filter(id => this.selected.has(id)).length;
      this.all.checked = ids.length > 0 && n === ids.length;
      this.all.indeterminate = n > 0 && n < ids.length;
      this.all.disabled = this.loading || !ids.length;
    }
  }

  #selectionChanged() { this.o.onSelect?.([...this.selected]); }
}
