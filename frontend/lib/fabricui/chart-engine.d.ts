// Types for chart-engine.js, made from its JSDoc by Fabric Kit's registry build.
/* eslint-disable */
export namespace ChartKit {
    let NS: string;
    let B4: number[];
    function el(tag: any, attrs: {}, parent: any): Element;
    function div(cls: any, parent: any, text: any): HTMLDivElement;
    function ticks(max: any, count?: number): {
        max: number;
        values: number[];
    };
    function tangents(xs: any, ys: any): any[];
    function path(xs: any, ys: any): string;
    function sampler(xs: any, ys: any): (x: any) => number;
    function rgb(hex: any): number[];
    function mix(a: any, b: any, t: any): any;
    function ease(t: any): number;
    let reduce: boolean;
    function table(host: any, caption: any, head: any, rows: any): void;
    function fillTip(tip: any, head: any, rows: any): void;
    function dither(src: any, dst: any, dpr: any, strength?: number, mask?: any): void;
    function fmtDay(d: any): string;
    function fmtMonth(d: any): string;
}
export class LineChart {
    /**
     * @param {HTMLElement} el
     * @param {{ labels: any[], series: { name: string, values: number[], color: string, gradient?: string[], area?: boolean, width?: number }[],
     *   format?: (v: number) => string, axis?: (v: number) => string, ticks?: "days" | "months" | "all",
     *   readout?: "callouts" | "tooltip", glow?: boolean, title?: string }} opts
     */
    constructor(el: HTMLElement, opts: {
        labels: any[];
        series: {
            name: string;
            values: number[];
            color: string;
            gradient?: string[];
            area?: boolean;
            width?: number;
        }[];
        format?: (v: number) => string;
        axis?: (v: number) => string;
        ticks?: "days" | "months" | "all";
        readout?: "callouts" | "tooltip";
        glow?: boolean;
        title?: string;
    });
    el: HTMLElement;
    opts: {
        labels: any[];
        series: {
            name: string;
            values: number[];
            color: string;
            gradient?: string[];
            area?: boolean;
            width?: number;
        }[];
        format?: (v: number) => string;
        axis?: (v: number) => string;
        ticks: string;
        readout: string;
        glow: boolean;
        title?: string;
    };
    format: (v: number) => string;
    axisFmt: (v: number) => string;
    title: string;
    callouts: boolean;
    P: {
        l: number;
        r: number;
        t: number;
        b: number;
    };
    canvas: HTMLCanvasElement;
    glowCv: HTMLCanvasElement;
    svg: Element;
    defs: Element;
    gGrid: Element;
    cross: Element;
    gLines: Element;
    gDots: Element;
    axis: HTMLDivElement;
    read: HTMLDivElement;
    hoverIdx: number;
    set(data: any): void;
    labels: any;
    series: any;
    scale: {
        max: number;
        values: number[];
    };
    from: any;
    animating: any;
    t0: number;
    shown: any;
    w: number;
    h: number;
    dpr: number;
    xPills: HTMLDivElement[];
    lines: any;
    dots: any;
    popHead: HTMLDivElement;
    calls: any;
    raf: number;
    off: HTMLCanvasElement;
    aura: ImageData;
    gx: any;
    glowRaf: number;
    #private;
}
export class BarChart {
    /**
     * @param {HTMLElement} el
     * @param {{ labels: string[], values: number[], color?: string, name?: string, format?: (v: number) => string,
     *   axis?: (v: number) => string, title?: string }} opts
     */
    constructor(el: HTMLElement, { labels, values, color, name, format, axis, title }: {
        labels: string[];
        values: number[];
        color?: string;
        name?: string;
        format?: (v: number) => string;
        axis?: (v: number) => string;
        title?: string;
    });
    el: HTMLElement;
    labels: string[];
    values: number[];
    color: string;
    name: string;
    format: (v: number) => string;
    axisFmt: (v: number) => string;
    P: {
        l: number;
        r: number;
        t: number;
        b: number;
    };
    svg: Element;
    canvas: HTMLCanvasElement;
    axis: HTMLDivElement;
    tip: HTMLDivElement;
    scale: {
        max: number;
        values: number[];
    };
    grow: number;
    hoverIdx: number;
    w: number;
    h: number;
    dpr: number;
    xPills: HTMLDivElement[];
    bars: Element[];
    caps: Element[];
    #private;
}
