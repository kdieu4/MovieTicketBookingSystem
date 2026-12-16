// Types for data-table-engine.js, made from its JSDoc by Fabric Kit's registry build.
/* eslint-disable */
export class DataTable {
    static ICON: {
        sort: string;
        prev: string;
        next: string;
        tick: string;
    };
    static checkbox(label: any): string;
    static "__#private@#skeleton"(c: any, row: any, col: any): string;
    /**
     * @param {HTMLElement} el  the .dt__body
     * @param {any} opts  the options above
     */
    constructor(el: HTMLElement, opts: any);
    el: HTMLElement;
    o: any;
    rows: any;
    sortKey: any;
    dir: number;
    page: number;
    query: string;
    selected: Set<any>;
    loading: boolean;
    reduce: MediaQueryList;
    destroy(): void;
    setRows(rows: any): void;
    search(q: any): void;
    select(ids: any): void;
    /** Show skeletons for `ms`, then the rows (a fetch). */
    load(ms?: any): void;
    loadT: NodeJS.Timeout;
    /** The rows that match the search, sorted. */
    get view(): any;
    tbody: HTMLTableSectionElement;
    all: Element;
    pages: Element;
    pill: GooSlide;
    render(): void;
    pageCount: number;
    pageRows: any;
    pillPlaced: any;
    #private;
}
import { GooSlide } from "./goo-slide";
