// Markup SVG (24×24, nét) cho các mục trong menu thao tác của bảng (Fabric Kit ContextMenu).
// Bọc trong <g> có fill/stroke để icon ăn theo màu của mục (kể cả màu đỏ của mục nguy hiểm).
const stroke = (paths) =>
  `<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</g>`;

export const MENU_ICONS = {
  view: stroke(
    '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  ),
  edit: stroke('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
  delete: stroke(
    '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
  ),
};
