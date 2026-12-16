import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();

  return NextResponse.json(
    {
      hasSession: session.hasSession,
      roles: session.roles,
      isAdmin: session.isAdmin,
      isStaff: session.isStaff,
      canManage: session.canManage,
      email: session.email,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
