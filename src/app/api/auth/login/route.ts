import { NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIdentifier } from '@/lib/security/rateLimit';
import { appendAuditLog, findAdminByEmail, mutateDb } from '@/lib/db/store';
import {
  setAdminSessionCookie,
  toPublicAdminUser,
  verifyPassword,
} from '@/lib/auth/crypto';

export async function POST(request: Request) {
  try {
    const ip = getClientIdentifier(request);
    const rate = checkRateLimit(`admin-login:${ip}`, 10, 300_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many login attempts. Please wait a few minutes.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email and password.' },
        { status: 400 }
      );
    }

    const user = findAdminByEmail(parsed.data.email);
    if (!user || !user.active || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials or inactive account.' },
        { status: 401 }
      );
    }

    await mutateDb((db) => {
      const target = db.adminUsers.find((u) => u.id === user.id);
      if (target) {
        target.lastLogin = new Date().toISOString();
      }
      appendAuditLog(db, {
        actorId: user.id,
        actorEmail: user.email,
        actorRole: user.role,
        action: 'LOGIN',
        entity: 'AdminUser',
        entityId: user.id,
        summary: `${user.email} (${user.role}) signed in to the Admin CMS.`,
      });
    });

    await setAdminSessionCookie(user);

    return NextResponse.json({
      success: true,
      data: { user: toPublicAdminUser(user) },
    });
  } catch (error) {
    console.error('[api/auth/login] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Login failed due to a server error.' },
      { status: 500 }
    );
  }
}
