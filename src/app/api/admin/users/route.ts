import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { adminUserCreateSchema } from '@/lib/validation/schemas';
import { hashPassword, toPublicAdminUser } from '@/lib/auth/crypto';
import { appendAuditLog, generateId, mutateDb } from '@/lib/db/store';

export async function POST(request: Request) {
  const auth = await requireAdminSession('OWNER');
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = adminUserCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid user payload.' },
        { status: 400 }
      );
    }

    const created = await mutateDb((db) => {
      if (
        db.adminUsers.some(
          (u) => u.email.toLowerCase() === parsed.data.email.toLowerCase()
        )
      ) {
        throw new Error('An admin user with this email already exists.');
      }

      const user = {
        id: generateId('usr'),
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        passwordHash: hashPassword(parsed.data.password),
        role: parsed.data.role,
        active: true,
        createdAt: new Date().toISOString(),
        lastLogin: null,
      };
      db.adminUsers.push(user);
      appendAuditLog(db, {
        actorId: auth.session.sub,
        actorEmail: auth.session.email,
        actorRole: auth.session.role,
        action: 'CREATE',
        entity: 'AdminUser',
        entityId: user.id,
        summary: `Added admin user ${user.email} with role ${user.role}.`,
      });
      return toPublicAdminUser(user);
    });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unable to create user.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminSession('OWNER');
  if (!auth.ok) return auth.response;

  const { id, role, active } = await request.json();
  if (!id) {
    return NextResponse.json({ success: false, error: 'User ID is required.' }, { status: 400 });
  }
  if (id === auth.session.sub && active === false) {
    return NextResponse.json(
      { success: false, error: 'You cannot deactivate your own Owner account.' },
      { status: 400 }
    );
  }

  const updated = await mutateDb((db) => {
    const user = db.adminUsers.find((u) => u.id === id);
    if (!user) return null;
    if (role && ['OWNER', 'ADMIN', 'EDITOR'].includes(role)) user.role = role;
    if (typeof active === 'boolean') user.active = active;
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'UPDATE',
      entity: 'AdminUser',
      entityId: user.id,
      summary: `Updated admin user ${user.email} (role: ${user.role}, active: ${user.active}).`,
    });
    return toPublicAdminUser(user);
  });

  if (!updated) {
    return NextResponse.json({ success: false, error: 'User not found.' }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: updated });
}
