import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';

export async function GET() {
  const auth = await requireAdminSession('EDITOR');
  if (!auth.ok) return auth.response;
  return NextResponse.json({
    success: true,
    data: {
      id: auth.session.sub,
      name: auth.session.name,
      email: auth.session.email,
      role: auth.session.role,
    },
  });
}
