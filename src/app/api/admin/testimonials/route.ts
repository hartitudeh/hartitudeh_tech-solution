import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { testimonialUpsertSchema } from '@/lib/validation/schemas';
import { appendAuditLog, generateId, mutateDb } from '@/lib/db/store';

export async function POST(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = testimonialUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message || 'Invalid testimonial.' },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.status === 'PUBLISHED' && !data.permissionConfirmed) {
    return NextResponse.json(
      {
        success: false,
        error: 'Written client permission must be confirmed before publishing a testimonial.',
      },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const saved = await mutateDb((db) => {
    if (data.id) {
      const idx = db.testimonials.findIndex((t) => t.id === data.id);
      if (idx === -1) return null;
      db.testimonials[idx] = { ...db.testimonials[idx], ...data };
      appendAuditLog(db, {
        actorId: auth.session.sub,
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: 'UPDATE',
        entity: 'Testimonial',
        entityId: data.id,
        summary: `Updated testimonial by ${data.customerName} (${data.status}).`,
      });
      return db.testimonials[idx];
    }

    const created = {
      ...data,
      id: generateId('test'),
      createdAt: now,
    };
    db.testimonials.unshift(created);
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'CREATE',
      entity: 'Testimonial',
      entityId: created.id,
      summary: `Added testimonial from ${created.customerName} (${created.status}).`,
    });
    return created;
  });

  if (!saved) {
    return NextResponse.json({ success: false, error: 'Testimonial not found.' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: saved });
}
