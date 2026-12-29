import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { articleUpsertSchema } from '@/lib/validation/schemas';
import { appendAuditLog, generateId, mutateDb } from '@/lib/db/store';

export async function POST(request: Request) {
  const auth = await requireAdminSession('EDITOR');
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = articleUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid article payload.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const now = new Date().toISOString();

    const saved = await mutateDb((db) => {
      if (data.id) {
        const idx = db.articles.findIndex((a) => a.id === data.id);
        if (idx === -1) return null;
        const existing = db.articles[idx];
        db.articles[idx] = {
          ...existing,
          title: data.title,
          slug: data.slug,
          excerpt: data.excerpt,
          body: data.body,
          category: data.category,
          author: data.author,
          authorRole: data.authorRole,
          readTime: data.readTime,
          coverImage: data.coverImage,
          status: data.status,
          publishedAt: data.publishedAt || existing.publishedAt,
          seo: {
            metaTitle: data.metaTitle || data.title,
            metaDescription: data.metaDescription || data.excerpt,
          },
          updatedAt: now,
        };
        appendAuditLog(db, {
          actorId: auth.session.sub,
          actorEmail: auth.session.email,
          actorRole: auth.session.role,
          action: 'UPDATE',
          entity: 'Article',
          entityId: data.id,
          summary: `Updated article "${data.title}" (${data.status}).`,
        });
        return db.articles[idx];
      }

      if (db.articles.some((a) => a.slug === data.slug)) {
        throw new Error('An article with this URL slug already exists.');
      }

      const created = {
        id: generateId('art'),
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        body: data.body,
        category: data.category,
        author: data.author,
        authorRole: data.authorRole,
        readTime: data.readTime,
        coverImage: data.coverImage,
        seo: {
          metaTitle: data.metaTitle || data.title,
          metaDescription: data.metaDescription || data.excerpt,
        },
        status: data.status,
        publishedAt: data.publishedAt || now,
        updatedAt: now,
      };
      db.articles.unshift(created);
      appendAuditLog(db, {
        actorId: auth.session.sub,
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: 'CREATE',
        entity: 'Article',
        entityId: created.id,
        summary: `Created article "${created.title}" (${created.status}).`,
      });
      return created;
    });

    if (!saved) {
      return NextResponse.json({ success: false, error: 'Article not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unable to save article.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminSession('EDITOR');
  if (!auth.ok) return auth.response;

  const { id, status } = await request.json();
  if (!id || !status) {
    return NextResponse.json({ success: false, error: 'Article ID and status required.' }, { status: 400 });
  }

  const updated = await mutateDb((db) => {
    const article = db.articles.find((a) => a.id === id);
    if (!article) return null;
    article.status = status;
    article.updatedAt = new Date().toISOString();
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'STATUS_UPDATE',
      entity: 'Article',
      entityId: article.id,
      summary: `Changed article "${article.title}" status to ${status}.`,
    });
    return article;
  });

  if (!updated) {
    return NextResponse.json({ success: false, error: 'Article not found.' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: updated });
}
