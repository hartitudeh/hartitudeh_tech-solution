import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { serviceUpsertSchema } from '@/lib/validation/schemas';
import { appendAuditLog, generateId, mutateDb } from '@/lib/db/store';

export async function POST(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = serviceUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid service payload.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const now = new Date().toISOString();

    const saved = await mutateDb((db) => {
      if (data.id) {
        const idx = db.services.findIndex((s) => s.id === data.id);
        if (idx === -1) return null;
        const existing = db.services[idx];
        db.services[idx] = {
          ...existing,
          categoryId: data.categoryId,
          title: data.title,
          slug: data.slug,
          shortTitle: data.shortTitle,
          tagline: data.tagline,
          intro: data.intro,
          customerProblem: data.customerProblem,
          content: data.content,
          capabilities: data.capabilities,
          deliverables: data.deliverables,
          exclusions: data.exclusions,
          primaryCtaLabel: data.primaryCtaLabel,
          quoteServiceKey: data.quoteServiceKey,
          heroImage: data.heroImage,
          iconKey: data.iconKey,
          sortOrder: data.sortOrder,
          status: data.status,
          seo: {
            metaTitle: data.metaTitle || existing.seo.metaTitle || data.title,
            metaDescription:
              data.metaDescription || existing.seo.metaDescription || data.intro,
            ogImage: data.heroImage,
          },
          updatedAt: now,
        };
        appendAuditLog(db, {
          actorId: auth.session.sub,
          actorEmail: auth.session.email,
          actorRole: auth.session.role,
          action: 'UPDATE',
          entity: 'Service',
          entityId: data.id,
          summary: `Updated service "${data.title}" (${data.status}).`,
        });
        return db.services[idx];
      }

      const duplicate = db.services.find((s) => s.slug === data.slug);
      if (duplicate) {
        throw new Error('A service with this URL slug already exists.');
      }

      const created = {
        id: generateId('svc'),
        categoryId: data.categoryId,
        title: data.title,
        slug: data.slug,
        shortTitle: data.shortTitle,
        tagline: data.tagline,
        intro: data.intro,
        customerProblem: data.customerProblem,
        content: data.content,
        capabilities: data.capabilities,
        deliverables: data.deliverables,
        exclusions: data.exclusions,
        process: [
          { stepNumber: 1, title: 'Discover', description: 'Clarify project scope and goals.' },
          { stepNumber: 2, title: 'Plan', description: 'Structure deliverables, timeline, and milestones.' },
          { stepNumber: 3, title: 'Create', description: 'Execute with disciplined quality checks.' },
          { stepNumber: 4, title: 'Deliver', description: 'Review, hand over assets, and support launch.' },
        ],
        faqs: [],
        primaryCtaLabel: data.primaryCtaLabel,
        quoteServiceKey: data.quoteServiceKey,
        heroImage: data.heroImage,
        iconKey: data.iconKey,
        sortOrder: data.sortOrder,
        seo: {
          metaTitle: data.metaTitle || data.title,
          metaDescription: data.metaDescription || data.intro,
          ogImage: data.heroImage,
        },
        status: data.status,
        updatedAt: now,
      };
      db.services.push(created);
      appendAuditLog(db, {
        actorId: auth.session.sub,
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: 'CREATE',
        entity: 'Service',
        entityId: created.id,
        summary: `Created new service "${created.title}".`,
      });
      return created;
    });

    if (!saved) {
      return NextResponse.json({ success: false, error: 'Service not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to save service.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  const { id, status, sortOrder } = await request.json();
  if (!id) {
    return NextResponse.json({ success: false, error: 'Service ID required.' }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const svc = db.services.find((s) => s.id === id);
    if (!svc) return null;
    if (status) svc.status = status;
    if (typeof sortOrder === 'number') svc.sortOrder = sortOrder;
    svc.updatedAt = new Date().toISOString();
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'STATUS_UPDATE',
      entity: 'Service',
      entityId: svc.id,
      summary: `Updated service "${svc.title}" status/order (${svc.status}, #${svc.sortOrder}).`,
    });
    return svc;
  });

  if (!updated) {
    return NextResponse.json({ success: false, error: 'Service not found.' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: updated });
}
