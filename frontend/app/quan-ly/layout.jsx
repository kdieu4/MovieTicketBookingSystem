import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import ManageShell from '@/components/manage/ManageShell';
import NoAccess from '@/components/manage/NoAccess';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Quản lý | Seenema',
  description: 'Khu vực quản trị và nhân viên của Seenema',
};

export default async function ManageLayout({ children }) {
  const session = await getSession();

  if (!session.hasSession) {
    redirect('/dang-nhap?next=%2Fquan-ly');
  }

  if (!session.canManage) {
    return <NoAccess email={session.email} />;
  }

  return <ManageShell session={session}>{children}</ManageShell>;
}
