import { NextResponse } from 'next/server';
import { clearAdminSessionCookie, getSessionFromCookies } from '@/lib/auth/crypto';
import { appendAuditLog, mutateDb } from '@/lib/db/store';

export async function POST() {
  const session = await getSessionFromCookies();
  if (session) {
    await mutateDb((db) => {
      appendAuditLog(db, {
        actorId: session.sub,
        actorEmail: session.email,
        actorRole: session.role,
        action: 'LOGOUT',
        entity: 'AdminUser',
        entityId: session.sub,
        summary: `${session.email} signed out of the Admin CMS.`,
      });
    });
  }
  await clearAdminSessionCookie();
  return NextResponse.json({ success: true });
}
