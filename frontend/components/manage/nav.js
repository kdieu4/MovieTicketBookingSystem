// Danh mục điều hướng của khu vực quản lý, gom theo nhóm và lọc theo vai trò.
// STAFF chỉ thấy Tổng quan và Suất chiếu; ADMIN thấy toàn bộ.
import {
  Armchair,
  Building2,
  CalendarClock,
  DoorOpen,
  Film,
  LayoutDashboard,
  Tags,
  Users,
} from 'lucide-react';

export const MANAGE_ROLE_LABEL = {
  ADMIN: 'Quản trị viên',
  STAFF: 'Nhân viên',
};

export const MANAGE_NAV = [
  {
    group: null,
    items: [
      {
        href: '/quan-ly',
        label: 'Tổng quan',
        icon: LayoutDashboard,
        roles: ['ADMIN', 'STAFF'],
        exact: true,
      },
    ],
  },
  {
    group: 'Nội dung',
    items: [
      { href: '/quan-ly/phim', label: 'Phim', icon: Film, roles: ['ADMIN'] },
      { href: '/quan-ly/the-loai', label: 'Thể loại', icon: Tags, roles: ['ADMIN'] },
    ],
  },
  {
    group: 'Rạp & lịch chiếu',
    items: [
      { href: '/quan-ly/rap', label: 'Rạp chiếu', icon: Building2, roles: ['ADMIN'] },
      { href: '/quan-ly/phong', label: 'Phòng chiếu', icon: DoorOpen, roles: ['ADMIN'] },
      { href: '/quan-ly/ghe', label: 'Ghế', icon: Armchair, roles: ['ADMIN'] },
      {
        href: '/quan-ly/suat-chieu',
        label: 'Suất chiếu',
        icon: CalendarClock,
        roles: ['ADMIN', 'STAFF'],
      },
    ],
  },
  {
    group: 'Hệ thống',
    items: [{ href: '/quan-ly/nguoi-dung', label: 'Người dùng', icon: Users, roles: ['ADMIN'] }],
  },
];

/** Nhóm điều hướng chỉ gồm các mục mà vai trò hiện tại được phép vào. */
export function navForSession(session) {
  const roles = session?.roles ?? [];
  const allowed = (item) => item.roles.some((role) => roles.includes(role));

  return MANAGE_NAV.map((section) => ({
    ...section,
    items: section.items.filter(allowed),
  })).filter((section) => section.items.length > 0);
}

/** Tên màn đang mở, dùng cho tiêu đề trên thanh trên cùng. */
export function titleForPath(pathname, session) {
  const sections = navForSession(session);
  for (const section of sections) {
    for (const item of section.items) {
      if (item.exact ? pathname === item.href : pathname.startsWith(item.href)) {
        return item.label;
      }
    }
  }
  return 'Quản lý';
}

/** Vai trò cao nhất của phiên để hiển thị nhãn: ADMIN trước STAFF. */
export function primaryRole(session) {
  if (session?.isAdmin) return 'ADMIN';
  if (session?.isStaff) return 'STAFF';
  return null;
}
