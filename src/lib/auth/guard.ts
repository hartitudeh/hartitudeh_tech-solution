import { NextResponse } from 'next/server';
import type { AdminRole } from '@/types';
import { getSessionFromCookies, hasRequiredRole, type SessionPayload } from './crypto';
import { findAdminById } from '@/lib/db/store';

export async function requireAdminSession(
  minRole: AdminRole = 'EDITOR'
): Promise<
  | { ok: true; session: SessionPayload }
  | { ok: false; response: NextResponse }
> {
  const session = await getSessionFromCookies();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, error: 'Authentication required.' },
        { status: 401 }
      ),
    };
  }

  const user = findAdminById(session.sub);
  if (!user || !user.active) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, error: 'Admin account is inactive or no longer exists.' },
        { status: 401 }
      ),
    };
  }

  if (!hasRequiredRole(user.role, minRole)) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          success: false,
          error: `Insufficient permissions. Requires ${minRole} role or higher.`,
        },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true,
    session: {
      ...session,
      role: user.role,
      name: user.name,
      email: user.email,
    },
  };
}
