import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { courseUpsertSchema } from '@/lib/validation/schemas';
import { appendAuditLog, generateId, mutateDb } from '@/lib/db/store';

export async function POST(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = courseUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid course payload.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const now = new Date().toISOString();

    const saved = await mutateDb((db) => {
      if (data.id) {
        const idx = db.courses.findIndex((c) => c.id === data.id);
        if (idx === -1) return null;
        db.courses[idx] = {
          ...db.courses[idx],
          ...data,
          updatedAt: now,
        };
        appendAuditLog(db, {
          actorId: auth.session.sub,
          actorEmail: auth.session.email,
          actorRole: auth.session.role,
          action: 'UPDATE',
          entity: 'Course',
          entityId: data.id,
          summary: `Updated Tech Academy course "${data.title}".`,
        });
        return db.courses[idx];
      }

      if (db.courses.some((c) => c.slug === data.slug)) {
        throw new Error('A course with this slug already exists.');
      }

      const created = {
        ...data,
        id: generateId('course'),
        curriculum: [
          {
            weekOrUnit: 'Module 1',
            title: 'Core Fundamentals & Practical Setup',
            topics: ['Orientation, essential tools, and guided practical foundations'],
          },
        ],
        faqs: [],
        updatedAt: now,
      };
      db.courses.push(created);
      appendAuditLog(db, {
        actorId: auth.session.sub,
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: 'CREATE',
        entity: 'Course',
        entityId: created.id,
        summary: `Created Tech Academy course "${created.title}".`,
      });
      return created;
    });

    if (!saved) {
      return NextResponse.json({ success: false, error: 'Course not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unable to save course.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  const { id, status, intake, fee, feeApproved } = await request.json();
  if (!id) {
    return NextResponse.json({ success: false, error: 'Course ID required.' }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const course = db.courses.find((c) => c.id === id);
    if (!course) return null;
    if (status) course.status = status;
    if (typeof intake === 'string') course.intake = intake;
    if (typeof fee === 'string') course.fee = fee;
    if (typeof feeApproved === 'boolean') course.feeApproved = feeApproved;
    course.updatedAt = new Date().toISOString();
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'UPDATE',
      entity: 'Course',
      entityId: course.id,
      summary: `Updated course "${course.title}" (${course.status}).`,
    });
    return course;
  });

  if (!updated) {
    return NextResponse.json({ success: false, error: 'Course not found.' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: updated });
}
