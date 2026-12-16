import { Dither } from "./dither";

/*
 * chart-engine.js — line / area and bar charts (see chart.css).
 *
 *   const c = new LineChart(el, {
 *     labels: [Date, …],                        // one per point
 *     series: [{ name, values, color, gradient: [c1, c2], area: true }],
 *     format: v => "$" + v,                     // values
 *     axis: v => "$" + v,                       // y pills (defaults to format)
 *     ticks: "days" | "months" | "all",         // which x labels get a pill
 *     readout: "callouts" | "tooltip",          // a popup riding above the point, or one tooltip
 *     glow: true,                               // a dithered aura behind the lines
 *   });
 *   c.set({ labels, series });                  // new data: the lines glide to it
 *
 *   new BarChart(el, { labels, values, color, format });
 *
 * The look: a plain card, values and dates in small pills, smooth lines
 * (monotone, never overshooting), a dithered fill or aura in the series'
 * own colour (the library's dither effect), a crosshair that snaps to the
 * nearest point with ringed dots on every line. Readouts are either a popup
 * that rides above the hovered point (always shown, on the latest point at
 * rest), or one tooltip with a
 * colour key per series and the numbers right-aligned. Every chart carries a
 * visually hidden table of its numbers, and ← / → move the crosshair.
 */
export const ChartKit = {
  NS: "http://www.w3.org/2000/svg",
  B4: Dither.B4,   // the library's 4×4 Bayer (dither.js)

  el(tag, attrs = {}, parent) {
    const e = document.createElementNS(ChartKit.NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  },
  div(cls, parent, text) {
    const d = document.createElement("div");
    d.className = cls;
    if (text != null) d.textContent = text;
    if (parent) parent.appendChild(d);
    return d;
  },

  // clean tick values from 0
  ticks(max, count = 4) {
    if (max <= 0) return { max: 1, values: [0, 1] };
    const raw = max / count, mag = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
    const top = Math.ceil(max / step) * step, values = [];
    for (let v = 0; v <= top + 1e-9; v += step) values.push(+v.toFixed(6));
    return { max: top, values };
  },

  // monotone cubic (Fritsch–Carlson): smooth, never overshoots the data
  tangents(xs, ys) {
    const n = xs.length, m = new Array(n).fill(0);
    if (n < 2) return m;
    const d = [];
    for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
    }
    return m;
  },
  path(xs, ys) {
    const m = ChartKit.tangents(xs, ys);
    let d = `M${xs[0]},${ys[0]}`;
    for (let i = 0; i < xs.length - 1; i++) {
      const h = (xs[i + 1] - xs[i]) / 3;
      d += `C${xs[i] + h},${ys[i] + m[i] * h} ${xs[i + 1] - h},${ys[i + 1] - m[i + 1] * h} ${xs[i + 1]},${ys[i + 1]}`;
    }
    return d;
  },
  sampler(xs, ys) {
    const m = ChartKit.tangents(xs, ys);
    return x => {
      let i = 0;
      while (i < xs.length - 2 && x > xs[i + 1]) i++;
      const h = xs[i + 1] - xs[i], t = Math.min(1, Math.max(0, (x - xs[i]) / h)), t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
    };
  },

  rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; },
  mix(a, b, t) { return a.map((v, i) => Math.round(v + (b[i] - v) * t)); },

  ease: t => 1 - (1 - t) ** 5,
  // (on the server, where this module is also loaded, there's no matchMedia)
  reduce: typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches,

  table(host, caption, head, rows) {
    let t = host.querySelector(".ch-table");
    if (!t) { t = document.createElement("table"); t.className = "ch-table"; host.appendChild(t); }
    t.replaceChildren();
    const cap = document.createElement("caption"); cap.textContent = caption; t.appendChild(cap);
    const tr = document.createElement("tr");
    for (const h of head) { const th = document.createElement("th"); th.textContent = h; tr.appendChild(th); }
    t.appendChild(tr);
    for (const r of rows) {
      const row = document.createElement("tr");
      for (const c of r) { const td = document.createElement("td"); td.textContent = c; row.appendChild(td); }
      t.appendChild(row);
    }
  },

  // one tooltip: a heading, then a colour key, name and value per row
  fillTip(tip, head, rows) {
    tip.replaceChildren();
    ChartKit.div("ch-tip__head", tip, head);
    for (const r of rows) {
      const row = ChartKit.div("ch-tip__row", tip);
      const key = ChartKit.div("ch-tip__key", row);
      key.style.background = r.color;
      ChartKit.div("ch-tip__name", row, r.name);
      ChartKit.div("ch-tip__value", row, r.value);
    }
  },

  // the library's dither, in colour: each 2px cell of `src` (a soft, blurred
  // picture) becomes a dot or nothing, by its strength against a Bayer
  // threshold, in that cell's own colour
  // (`mask(x)` optionally scales the strength across the width, in device px)
  dither(src, dst, dpr, strength = 1, mask = null) {
    const w = src.width, h = src.height;
    const data = src.data || src.getContext("2d").getImageData(0, 0, w, h).data;
    const g = dst.getContext("2d"), cell = Math.round(2 * dpr), dot = Math.max(1, Math.round(dpr));
    for (let x = 0, cx = 0; x < w; x += cell, cx++) {
      const m = mask ? mask(x) : 1;
      if (m < 0.01) continue;
      for (let y = 0, cy = 0; y < h; y += cell, cy++) {
      const i = (y * w + x) * 4, a = (data[i + 3] / 255) * m;
      if (a < 0.02) continue;
      const th = (ChartKit.B4[(cy & 3) * 4 + (cx & 3)] + 0.5) / 16;
      if (a * strength <= th) continue;
      g.fillStyle = `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`;   // (getImageData is not premultiplied)
      g.fillRect(x, y, dot, dot);
      }
    }
  },

  fmtDay: d => d instanceof Date ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : String(d),
  fmtMonth: d => d instanceof Date ? d.toLocaleDateString("en-US", { month: "short" }) : String(d),
};

export class LineChart {
  /**
   * @param {HTMLElement} el
   * @param {{ labels: any[], series: { name: string, values: number[], color: string, gradient?: string[], area?: boolean, width?: number }[],
   *   format?: (v: number) => string, axis?: (v: number) => string, ticks?: "days" | "months" | "all",
   *   readout?: "callouts" | "tooltip", glow?: boolean, title?: string }} opts
   */
  constructor(el, opts) {
    this.el = el;
    this.opts = { readout: "tooltip", ticks: "days", glow: false, ...opts };
    this.format = opts.format || (v => String(v));
    this.axisFmt = opts.axis || this.format;
    this.title = opts.title || "Chart";
    this.callouts = this.opts.readout === "callouts";
    // callouts ride above the point, so they need headroom, not a gutter
    this.P = { l: 64, r: 14, t: this.callouts ? 78 : 14, b: 44 };
    el.classList.add("ch-plot");
    el.tabIndex = 0;
    el.setAttribute("role", "figure");   // (not "img": its hidden data table stays reachable)
    this.canvas = document.createElement("canvas");
    this.canvas.className = "ch-fill";
    el.appendChild(this.canvas);
    this.glowCv = document.createElement("canvas");
    this.glowCv.className = "ch-fill ch-glow";
    el.appendChild(this.glowCv);
    this.svg = ChartKit.el("svg", { class: "ch-svg", "aria-hidden": "true" }, el);
    this.defs = ChartKit.el("defs", {}, this.svg);
    this.gGrid = ChartKit.el("g", {}, this.svg);
    this.cross = ChartKit.el("line", { class: "ch-cross" }, this.svg);
    this.gLines = ChartKit.el("g", {}, this.svg);
    this.gDots = ChartKit.el("g", { class: "ch-dots" }, this.svg);
    this.axis = ChartKit.div("ch-axis", el);
    this.axis.setAttribute("aria-hidden", "true");
    this.read = ChartKit.div(this.callouts ? "ch-pop" : "ch-tip", el);
    this.read.setAttribute("aria-hidden", "true");
    this.hoverIdx = -1;
    this.#data(opts, false);
    new ResizeObserver(() => this.#resize()).observe(el);
    this.#events();
  }

  set(data) { this.#data(data, !ChartKit.reduce); }

  #data({ labels, series }, animate) {
    const prev = this.shown;
    this.labels = labels;
    this.series = series;
    this.scale = ChartKit.ticks(Math.max(...series.flatMap(s => s.values)) * 1.1);
    const n = labels.length;
    this.from = series.map((s, k) => {
      const old = prev?.[k];
      if (!old) return s.values.slice();
      return Array.from({ length: n }, (_, i) => {
        const u = n > 1 ? (i / (n - 1)) * (old.length - 1) : 0, a = Math.floor(u), b = Math.min(old.length - 1, a + 1);
        return old[a] + (old[b] - old[a]) * (u - a);
      });
    });
    this.animating = animate && !!prev;
    this.t0 = performance.now();
    this.shown = this.animating ? this.from.map(v => v.slice()) : series.map(s => s.values.slice());
    this.el.setAttribute("aria-label", this.title);
    ChartKit.table(this.el, this.title, ["Date", ...series.map(s => s.name)],
      labels.map((l, i) => [ChartKit.fmtDay(l), ...series.map(s => this.format(s.values[i]))]));
    if (this.w) { this.#build(); this.#tick(); }
  }

  #resize() {
    const r = this.el.getBoundingClientRect();
    if (!r.width) return;
    this.w = r.width; this.h = r.height;
    this.dpr = Math.min(2, devicePixelRatio || 1);
    this.canvas.width = this.glowCv.width = Math.round(this.w * this.dpr);
    this.canvas.height = this.glowCv.height = Math.round(this.h * this.dpr);
    this.svg.setAttribute("viewBox", `0 0 ${this.w} ${this.h}`);
    this.#build();
    this.#render();
  }

  #x(i) { const P = this.P, n = this.labels.length; return P.l + (n > 1 ? (i / (n - 1)) * (this.w - P.l - P.r) : 0); }
  #y(v) { const P = this.P; return P.t + (1 - v / this.scale.max) * (this.h - P.t - P.b); }

  // which points get a date pill along the bottom
  #tickIdx() {
    const n = this.labels.length, mode = this.opts.ticks;
    if (mode === "all" || (mode !== "months" && n <= 8)) return [...Array(n).keys()];   // a week or so: every day
    if (mode === "months") {
      const out = [];
      // (labels may be date strings: read as Dates here)
      this.labels.forEach((d, i) => { if (i === 0 || new Date(d).getMonth() !== new Date(this.labels[i - 1]).getMonth()) out.push(i); });
      return out;
    }
    const k = Math.min(n, 5);
    return Array.from({ length: k }, (_, j) => Math.round((j * (n - 1)) / Math.max(1, k - 1)));
  }

  // the date pills ("days": five; "months": one a month), evenly spread across
  // the plot at one width, each naming the day (or month) under its centre.
  // Centred on their own points (the end ones kept inside the plot, months
  // four or five weeks long) and of different widths, their gaps came out
  // uneven. Returns false (and leaves them) if two months would get one name.
  #spread() {
    const P = this.P, { w, h } = this, pills = this.xPills, n = this.labels.length, N = pills.length;
    if (!N) return true;
    const months = this.opts.ticks === "months", fmt = months ? ChartKit.fmtMonth : ChartKit.fmtDay;
    const L = P.l - 8, R = w - P.r + 8, span = w - P.l - P.r;
    const at = pw => pills.map((_, k) => {
      const left = N > 1 ? L + (k * (R - L - pw)) / (N - 1) : L + (R - L - pw) / 2;
      // the end pills name the first and last points (the axis's ends); the rest, what's under them
      const i = N === n ? k : N > 1 && k === 0 ? 0 : N > 1 && k === N - 1 ? n - 1 : Math.max(0, Math.min(n - 1, Math.round(((left + pw / 2 - P.l) / span) * (n - 1))));
      return { left, i };
    });
    if (months) {
      const names = at(Math.max(...pills.map(p => p.offsetWidth))).map(o => fmt(this.labels[o.i]));
      if (new Set(names).size < N) return false;
    }
    for (let pass = 0; pass < 2; pass++) {   // a relabelled pill can come out a little wider: once more
      pills.forEach(p => { p.style.width = ""; });
      const pw = Math.max(...pills.map(p => p.offsetWidth));
      at(pw).forEach(({ left, i }, k) => {
        const p = pills[k];
        p.dataset.i = i;
        p.textContent = fmt(this.labels[i]);
        p.style.width = pw + "px";
        p.style.transform = `translate(${left}px, ${h - 30}px)`;
      });
    }
    return true;
  }

  #build() {
    const P = this.P, { w, h } = this;
    // hairline guides behind the value pills
    this.gGrid.replaceChildren();
    this.axis.replaceChildren();
    for (const v of this.scale.values) {
      const y = Math.round(this.#y(v)) + 0.5;
      ChartKit.el("line", { class: v === 0 ? "ch-base" : "ch-grid", x1: P.l, x2: w - P.r, y1: y, y2: y }, this.gGrid);
      const pill = ChartKit.div("ch-pill ch-pill--y", this.axis, this.axisFmt(v));
      pill.style.transform = `translate(0, ${y - 12}px)`;
    }
    this.xPills = this.#tickIdx().map(i => {
      const pill = ChartKit.div("ch-pill ch-pill--x", this.axis, this.opts.ticks === "months" ? ChartKit.fmtMonth(this.labels[i]) : ChartKit.fmtDay(this.labels[i]));
      pill.dataset.i = i;
      return pill;
    });
    // pills are centred on their point, kept inside the plot's width
    const place = () => this.xPills.forEach(p => {
      const pw = p.offsetWidth, cx = this.#x(+p.dataset.i);
      p.style.transform = `translate(${Math.max(P.l - 8, Math.min(w - P.r + 8 - pw, cx - pw / 2))}px, ${h - 30}px)`;
    });
    // "days" and "months" are spread evenly; "all" (every point) stays on its points
    requestAnimationFrame(() => { if (this.opts.ticks === "all" || !this.#spread()) place(); });
    // lines: a gradient stroke where the series has one
    this.defs.replaceChildren();
    this.gLines.replaceChildren();
    this.gDots.replaceChildren();
    this.lines = this.series.map(s => {
      let stroke = s.color;
      if (s.gradient) {
        const id = `chg-${Math.random().toString(36).slice(2, 8)}`;
        const lg = ChartKit.el("linearGradient", { id, gradientUnits: "userSpaceOnUse", x1: P.l, x2: w - P.r, y1: 0, y2: 0 }, this.defs);
        ChartKit.el("stop", { offset: "0", "stop-color": s.gradient[0] }, lg);
        ChartKit.el("stop", { offset: "1", "stop-color": s.gradient[1] }, lg);
        stroke = `url(#${id})`;
      }
      return ChartKit.el("path", { class: "ch-line", stroke, "stroke-width": s.width || 2 }, this.gLines);
    });
    this.dots = this.series.map(s => ChartKit.el("circle", { class: "ch-dot", r: 5, fill: s.gradient ? s.gradient[1] : s.color }, this.gDots));
    if (this.callouts) {
      this.read.replaceChildren();
      const pop = this.read;
      pop.style.transition = "none";               // placed, not flown in, when (re)built
      requestAnimationFrame(() => requestAnimationFrame(() => { pop.style.transition = ""; }));
      this.popHead = ChartKit.div("ch-pop__head", pop);
      this.calls = this.series.map(s => {
        const row = ChartKit.div("ch-pop__row", pop);
        const dot = ChartKit.div("ch-pop__dot", row);
        dot.style.background = s.gradient ? s.gradient[1] : s.color;
        row.value = ChartKit.div("ch-pop__value", row);
        ChartKit.div("ch-pop__name", row, s.name);
        return row;
      });
    }
  }

  #tick() {
    if (this.raf) return;
    const step = now => {
      this.raf = 0;
      if (this.animating) {
        const t = Math.min(1, (now - this.t0) / 600), e = ChartKit.ease(t);
        this.shown = this.series.map((s, k) => s.values.map((v, i) => this.from[k][i] + (v - this.from[k][i]) * e));
        if (t >= 1) this.animating = false;
      }
      this.#render();
      if (this.animating) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  #render() {
    if (!this.w || !this.lines) return;
    const n = this.labels.length, xs = Array.from({ length: n }, (_, i) => this.#x(i));
    this.series.forEach((s, k) => this.lines[k].setAttribute("d", ChartKit.path(xs, this.shown[k].map(v => this.#y(v)))));
    this.#paint(xs);
    this.#hover(this.hoverIdx, true);
  }

  // the canvas layer: a dithered fill under an area series; and, when glow is
  // on, the soft glow of every line (blurred, kept aside) that's dithered in
  // only round the crosshair while you hover
  #paint(xs) {
    const g = this.canvas.getContext("2d"), dpr = this.dpr;
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const base = this.#y(0);
    if (this.opts.glow) {
      const off = this.off || (this.off = document.createElement("canvas"));
      off.width = this.canvas.width; off.height = this.canvas.height;
      const o = off.getContext("2d", { willReadFrequently: true });
      o.clearRect(0, 0, off.width, off.height);
      o.filter = `blur(${14 * dpr}px)`;
      o.lineCap = "round"; o.lineJoin = "round";
      this.series.forEach((s, k) => {
        const p = new Path2D(ChartKit.path(xs.map(x => x * dpr), this.shown[k].map(v => this.#y(v) * dpr)));
        o.globalAlpha = 0.42;
        o.strokeStyle = s.color;
        o.lineWidth = 12 * dpr;
        o.stroke(p);
      });
      o.filter = "none";
      this.aura = o.getImageData(0, 0, off.width, off.height);
      this.#glow();
    }
    this.series.forEach((s, k) => {
      if (!s.area) return;
      const f = ChartKit.sampler(xs, this.shown[k].map(v => this.#y(v)));
      const c0 = ChartKit.rgb(s.gradient ? s.gradient[0] : s.color), c1 = ChartKit.rgb(s.gradient ? s.gradient[1] : s.color);
      const cell = 2, x0 = xs[0], x1 = xs[xs.length - 1];
      for (let x = Math.ceil(x0 / cell) * cell; x <= x1; x += cell) {
        const top = f(x), span = base - top;
        if (span <= 1) continue;
        const c = ChartKit.mix(c0, c1, (x - x0) / (x1 - x0));
        g.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},0.75)`;
        const cx = (x / cell) & 3;
        for (let y = Math.ceil(top / cell) * cell + cell; y < base; y += cell) {
          const d = 0.44 * Math.max(0, 1 - (y - top) / (span * 0.8)) ** 1.5;
          if (d <= 0) break;
          if (d > (ChartKit.B4[((y / cell) & 3) * 4 + cx] + 0.5) / 16) g.fillRect(x * dpr, y * dpr, dpr, dpr);
        }
      }
    });
  }

  // the glow, dithered in a soft band round the crosshair; the band glides
  // after the crosshair rather than jumping point to point
  #glow() {
    if (!this.aura) return;
    const want = this.hoverIdx >= 0 ? this.#x(this.hoverIdx) : null;
    if (want == null) { this.glowCv.removeAttribute("data-on"); return; }
    this.glowCv.setAttribute("data-on", "");
    if (this.gx == null || !this.glowCv.hasAttribute("data-was")) this.gx = want;
    this.glowCv.setAttribute("data-was", "");
    if (this.glowRaf) return;
    const step = () => {
      this.glowRaf = 0;
      const target = this.hoverIdx >= 0 ? this.#x(this.hoverIdx) : this.gx;
      this.gx += (target - this.gx) * 0.35;
      if (Math.abs(target - this.gx) < 0.5) this.gx = target;
      const g = this.glowCv.getContext("2d"), dpr = this.dpr, cx = this.gx * dpr, s2 = 2 * (64 * dpr) ** 2;
      g.clearRect(0, 0, this.glowCv.width, this.glowCv.height);
      ChartKit.dither(this.aura, this.glowCv, dpr, 0.34, x => Math.exp(-((x - cx) ** 2) / s2));
      if (this.gx !== target) this.glowRaf = requestAnimationFrame(step);
    };
    this.glowRaf = requestAnimationFrame(step);
  }

  #events() {
    const el = this.el;
    const at = e => {
      const r = el.getBoundingClientRect(), P = this.P, n = this.labels.length;
      const u = (e.clientX - r.left - P.l) / (this.w - P.l - P.r);
      if (u < -0.05 || u > 1.05) return -1;
      return Math.max(0, Math.min(n - 1, Math.round(u * (n - 1))));
    };
    el.addEventListener("pointermove", e => this.#hover(at(e)));
    el.addEventListener("pointerleave", () => this.#hover(-1));
    el.addEventListener("focus", () => this.#hover(this.labels.length - 1));
    el.addEventListener("blur", () => this.#hover(-1));
    el.addEventListener("keydown", e => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (e.key === "Escape") return this.#hover(-1);
      if (!d) return;
      e.preventDefault();
      const n = this.labels.length;
      this.#hover(Math.max(0, Math.min(n - 1, (this.hoverIdx < 0 ? n - 1 : this.hoverIdx) + d)));
    });
  }

  #hover(i, fromRender) {
    if (!fromRender) {
      const changed = i !== this.hoverIdx;
      this.hoverIdx = i;
      if (i < 0) this.glowCv.removeAttribute("data-was");
      if (changed && this.opts.glow) this.#glow();
    }
    const n = this.labels.length;
    // callouts always show (at the latest point when nothing is hovered)
    if (i < 0 && this.callouts) i = n - 1;
    const on = i >= 0;
    this.el.toggleAttribute("data-hover", on);
    if (!on || !this.lines) return;
    const x = this.#x(i), P = this.P;
    this.cross.setAttribute("x1", x); this.cross.setAttribute("x2", x);
    this.cross.setAttribute("y1", P.t - 6); this.cross.setAttribute("y2", this.h - P.b - 0.5);   // it stops on the baseline, never through it
    const ys = this.shown.map(v => this.#y(v[i]));
    this.dots.forEach((d, k) => { d.setAttribute("cx", x); d.setAttribute("cy", ys[k]); });
    // the date pill for this point lights up (or the nearest one before it)
    let lit = null;
    for (const p of this.xPills || []) if (+p.dataset.i <= i) lit = p;
    for (const p of this.xPills || []) p.toggleAttribute("data-on", p === lit && this.hoverIdx >= 0);
    if (this.callouts) {
      // a popup above the point, centred on the crosshair, kept inside the plot
      this.popHead.textContent = ChartKit.fmtDay(this.labels[i]);
      this.calls.forEach((r, k) => { r.value.textContent = this.format(Math.round(this.series[k].values[i])); });
      const pop = this.read, pw = pop.offsetWidth, ph = pop.offsetHeight;
      const left = Math.max(0, Math.min(this.w - pw, x - pw / 2));
      let top = Math.min(...ys) - ph - 14;
      if (top < 0) top = Math.max(...ys) + 14;          // no room above: just below the lowest dot
      pop.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
      return;
    }
    const day = new Date(this.labels[i]);   // (a string label that isn't a date reads as itself)
    const head = this.opts.ticks === "months" ? (isNaN(+day) ? String(this.labels[i]) : day.toLocaleDateString("en-US", { month: "long", day: "numeric" })) : ChartKit.fmtDay(this.labels[i]);
    ChartKit.fillTip(this.read, head, this.series.map(s => ({ name: s.name, color: s.color, value: this.format(Math.round(s.values[i])) })));
    const tw = this.read.offsetWidth, th = this.read.offsetHeight;
    let left = x + 18 + tw <= this.w ? x + 18 : x - 18 - tw;
    left = Math.max(0, Math.min(this.w - tw, left));
    const top = Math.max(0, Math.min(this.h - P.b - th, Math.min(...ys) - th / 2));
    this.read.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  }
}

export class BarChart {
  /**
   * @param {HTMLElement} el
   * @param {{ labels: string[], values: number[], color?: string, name?: string, format?: (v: number) => string,
   *   axis?: (v: number) => string, title?: string }} opts
   */
  constructor(el, { labels, values, color = "#338ced", name = "Value", format = v => String(v), axis, title = "Chart" }) {
    this.el = el;
    this.labels = labels;
    this.values = values;
    this.color = color;
    this.name = name;
    this.format = format;
    this.axisFmt = axis || format;
    // headroom above the tallest bar, for its tooltip
    this.P = { l: 64, r: 10, t: 66, b: 44 };
    el.classList.add("ch-plot");
    el.tabIndex = 0;
    el.setAttribute("role", "figure");
    el.setAttribute("aria-label", title);
    this.svg = ChartKit.el("svg", { class: "ch-svg", "aria-hidden": "true" }, el);
    // over the bars: the hovered bar's own dither
    this.canvas = document.createElement("canvas");
    this.canvas.className = "ch-fill";
    el.appendChild(this.canvas);
    this.axis = ChartKit.div("ch-axis", el);
    this.axis.setAttribute("aria-hidden", "true");
    this.tip = ChartKit.div("ch-tip ch-tip--compact", el);
    this.tip.setAttribute("aria-hidden", "true");
    this.scale = ChartKit.ticks(Math.max(...values) * 1.05, 2);   // few pills: the bars are short
    this.grow = ChartKit.reduce ? 2 : 0;
    this.hoverIdx = -1;
    ChartKit.table(el, title, ["Day", name], labels.map((l, i) => [l, format(values[i])]));
    new ResizeObserver(() => this.#resize()).observe(el);
    this.#events();
    // bars grow from the baseline, one after another, when the chart first shows
    if (!ChartKit.reduce) {
      new IntersectionObserver((es, io) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const f = now => {
          this.grow = (now - t0) / 1000;
          this.#render();
          if (this.grow < 1.3) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      }).observe(el);
    }
  }

  #resize() {
    const r = this.el.getBoundingClientRect();
    if (!r.width) return;
    this.w = r.width; this.h = r.height;
    this.dpr = Math.min(2, devicePixelRatio || 1);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.svg.setAttribute("viewBox", `0 0 ${this.w} ${this.h}`);
    this.#build();
    this.#render();
  }

  #y(v) { const P = this.P; return P.t + (1 - v / this.scale.max) * (this.h - P.t - P.b); }
  #slot() { const P = this.P; return (this.w - P.l - P.r) / this.labels.length; }
  #cx(i) { return this.P.l + this.#slot() * (i + 0.5); }
  #bw() { return Math.min(52, this.#slot() * 0.8); }

  #build() {
    const P = this.P, { w, h, svg } = this;
    svg.replaceChildren();
    this.axis.replaceChildren();
    const defs = ChartKit.el("defs", {}, svg);
    // each bar: its colour at the top, fading toward the baseline
    const id = `chb-${Math.random().toString(36).slice(2, 8)}`;
    const lg = ChartKit.el("linearGradient", { id, x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
    ChartKit.el("stop", { offset: "0", "stop-color": this.color }, lg);
    ChartKit.el("stop", { offset: "1", "stop-color": this.color, "stop-opacity": "0.16" }, lg);
    for (const v of this.scale.values) {
      const y = Math.round(this.#y(v)) + 0.5;
      ChartKit.el("line", { class: v === 0 ? "ch-base" : "ch-grid", x1: P.l, x2: w - P.r, y1: y, y2: y }, svg);
      const pill = ChartKit.div("ch-pill ch-pill--y", this.axis, this.axisFmt(v));
      pill.style.transform = `translate(0, ${y - 12}px)`;
    }
    this.xPills = this.labels.map((l, i) => {
      const p = ChartKit.div("ch-pill ch-pill--x", this.axis, l);
      requestAnimationFrame(() => { p.style.transform = `translate(${this.#cx(i) - p.offsetWidth / 2}px, ${h - 30}px)`; });
      return p;
    });
    this.bars = this.values.map(() => ChartKit.el("path", { class: "ch-bar", fill: `url(#${id})` }, svg));
    this.caps = this.values.map(() => ChartKit.el("rect", { class: "ch-cap", height: 2, rx: 1, fill: this.color }, svg));
  }

  #render() {
    if (!this.bars) return;
    const bw = this.#bw(), r = 6, base = this.#y(0);
    this.values.forEach((v, i) => {
      const t = Math.min(1, Math.max(0, (this.grow - i * 0.05) / 0.75));
      const hgt = (base - this.#y(v)) * ChartKit.ease(t);
      const x = this.#cx(i) - bw / 2, y = base - hgt, rr = Math.min(r, hgt);
      this.bars[i].setAttribute("d", hgt <= 0.01 ? "" :
        `M${x},${base}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + bw - rr}Q${x + bw},${y} ${x + bw},${y + rr}V${base}Z`);
      // a bright cap along the top edge
      const c = this.caps[i];
      c.setAttribute("x", x + rr * 0.6); c.setAttribute("y", y); c.setAttribute("width", Math.max(0, bw - rr * 1.2));
      c.style.opacity = hgt > 3 ? "" : 0;
    });
    this.#glow();
  }

  // the hovered bar takes the library's dither inside it: lighter dots,
  // thickest at the top, thinning toward the baseline
  #glow() {
    const g = this.canvas.getContext("2d");
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const i = this.hoverIdx;
    if (i < 0 || !this.w) return;
    const dpr = this.dpr, base = this.#y(0), top = this.#y(this.values[i]), bw = this.#bw(), x0 = this.#cx(i) - bw / 2;
    const c = ChartKit.mix(ChartKit.rgb(this.color), [255, 255, 255], 0.55);
    g.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},0.85)`;
    const cell = 2, r = 6;
    for (let y = Math.ceil(top / cell) * cell + cell; y < base - 1; y += cell) {
      const d = 0.5 * (1 - (y - top) / (base - top)) ** 1.3;
      for (let x = Math.ceil(x0 / cell) * cell + cell; x < x0 + bw - 1; x += cell) {
        // stay inside the rounded top corners
        const dx = Math.max(x0 + r - x, x - (x0 + bw - r), 0), dy = Math.max(top + r - y, 0);
        if (dx * dx + dy * dy > (r - 1.5) ** 2) continue;
        if (d > (ChartKit.B4[((y / cell) & 3) * 4 + ((x / cell) & 3)] + 0.5) / 16) g.fillRect(x * dpr, y * dpr, dpr, dpr);
      }
    }
  }

  #events() {
    const el = this.el;
    const at = e => {
      const r = el.getBoundingClientRect(), i = Math.floor((e.clientX - r.left - this.P.l) / this.#slot());
      return i >= 0 && i < this.labels.length ? i : -1;
    };
    el.addEventListener("pointermove", e => { const i = at(e); if (i !== this.hoverIdx) this.#hover(i); });
    el.addEventListener("pointerleave", () => this.#hover(-1));
    el.addEventListener("focus", () => this.#hover(this.values.indexOf(Math.max(...this.values))));
    el.addEventListener("blur", () => this.#hover(-1));
    el.addEventListener("keydown", e => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (e.key === "Escape") return this.#hover(-1);
      if (!d) return;
      e.preventDefault();
      this.#hover(Math.max(0, Math.min(this.labels.length - 1, (this.hoverIdx < 0 ? 0 : this.hoverIdx) + d)));
    });
  }

  #hover(i) {
    this.hoverIdx = i;
    this.el.toggleAttribute("data-hover", i >= 0);
    this.bars?.forEach((b, k) => b.toggleAttribute("data-on", k === i));
    this.caps?.forEach((b, k) => b.toggleAttribute("data-on", k === i));
    this.xPills?.forEach((p, k) => p.toggleAttribute("data-on", k === i));
    this.#glow();
    if (i < 0) return;
    ChartKit.fillTip(this.tip, this.labels[i], [{ name: this.name, color: this.color, value: this.format(this.values[i]) }]);
    // just above the hovered bar, and clear of any taller neighbour it spans
    const tw = this.tip.offsetWidth, th = this.tip.offsetHeight;
    const x = Math.max(0, Math.min(this.w - tw, this.#cx(i) - tw / 2));
    let top = this.#y(this.values[i]);
    this.values.forEach((v, k) => {
      const l = this.#cx(k) - this.#bw() / 2, r = l + this.#bw();
      if (r > x - 4 && l < x + tw + 4) top = Math.min(top, this.#y(v));
    });
    const y = Math.max(0, top - th - 10);
    this.tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }
}
