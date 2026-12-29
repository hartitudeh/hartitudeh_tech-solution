import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { siteSettingsUpdateSchema } from '@/lib/validation/schemas';
import { appendAuditLog, mutateDb } from '@/lib/db/store';

export async function PUT(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = siteSettingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid settings data.' },
      { status: 400 }
    );
  }

  const updated = await mutateDb((db) => {
    db.siteSettings = {
      ...parsed.data,
      updatedAt: new Date().toISOString(),
    };
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'UPDATE',
      entity: 'SiteSettings',
      entityId: 'default',
      summary: 'Updated company contact details, settings, and social links.',
    });
    return db.siteSettings;
  });

  return NextResponse.json({ success: true, data: updated });
}
