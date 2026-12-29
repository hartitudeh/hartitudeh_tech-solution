import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { projectUpsertSchema } from '@/lib/validation/schemas';
import { appendAuditLog, generateId, mutateDb } from '@/lib/db/store';

export async function POST(request: Request) {
  const auth = await requireAdminSession('EDITOR');
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = projectUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid project data.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const now = new Date().toISOString();

    const saved = await mutateDb((db) => {
      if (data.id) {
        const idx = db.projects.findIndex((p) => p.id === data.id);
        if (idx === -1) return null;
        db.projects[idx] = {
          ...db.projects[idx],
          ...data,
          updatedAt: now,
        };
        appendAuditLog(db, {
          actorId: auth.session.sub,
          actorEmail: auth.session.email,
          actorRole: auth.session.role,
          action: 'UPDATE',
          entity: 'Project',
          entityId: data.id,
          summary: `Updated portfolio project "${data.title}".`,
        });
        return db.projects[idx];
      }

      if (db.projects.some((p) => p.slug === data.slug)) {
        throw new Error('A project with this URL slug already exists.');
      }

      const created = {
        ...data,
        id: generateId('proj'),
        media: [{ url: data.coverImage, alt: data.title }],
        createdAt: now,
        updatedAt: now,
      };
      db.projects.unshift(created);
      appendAuditLog(db, {
        actorId: auth.session.sub,
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: 'CREATE',
        entity: 'Project',
        entityId: created.id,
        summary: `Created portfolio project "${created.title}".`,
      });
      return created;
    });

    if (!saved) {
      return NextResponse.json({ success: false, error: 'Project not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unable to save project.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminSession('EDITOR');
  if (!auth.ok) return auth.response;

  const { id, status, featured, isSamplePlaceholder } = await request.json();
  if (!id) {
    return NextResponse.json({ success: false, error: 'Project ID required.' }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const project = db.projects.find((p) => p.id === id);
    if (!project) return null;
    if (status) project.status = status;
    if (typeof featured === 'boolean') project.featured = featured;
    if (typeof isSamplePlaceholder === 'boolean') {
      project.isSamplePlaceholder = isSamplePlaceholder;
    }
    project.updatedAt = new Date().toISOString();
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'UPDATE',
      entity: 'Project',
      entityId: project.id,
      summary: `Updated project "${project.title}" (status: ${project.status}, featured: ${project.featured}).`,
    });
    return project;
  });

  if (!updated) {
    return NextResponse.json({ success: false, error: 'Project not found.' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: updated });
}
