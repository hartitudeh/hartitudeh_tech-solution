import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { enquiryUpdateSchema } from '@/lib/validation/schemas';
import { appendAuditLog, mutateDb, readDb, updateEnquiryStatusAndNotes } from '@/lib/db/store';

export async function PATCH(request: Request) {
  const auth = await requireAdminSession('ADMIN');
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const { kind, id, status, internalNotes } = body;
  if (!id || (kind !== 'contact' && kind !== 'course')) {
    return NextResponse.json(
      { success: false, error: 'Valid enquiry kind and ID are required.' },
      { status: 400 }
    );
  }

  const parsed = enquiryUpdateSchema.safeParse({ status, internalNotes });
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Invalid status or notes payload.' },
      { status: 400 }
    );
  }

  const updated = await updateEnquiryStatusAndNotes(
    kind,
    id,
    parsed.data.status,
    parsed.data.internalNotes
  );
  if (!updated) {
    return NextResponse.json({ success: false, error: 'Enquiry not found.' }, { status: 404 });
  }

  await mutateDb((db) => {
    appendAuditLog(db, {
      actorId: auth.session.sub,
      actorEmail: auth.session.email,
      actorRole: auth.session.role,
      action: 'UPDATE',
      entity: kind === 'contact' ? 'ContactEnquiry' : 'CourseEnquiry',
      entityId: id,
      summary: `Updated ${kind} enquiry ${id} to ${parsed.data.status}.`,
    });
  });

  return NextResponse.json({ success: true, data: updated });
}

// Authorized CSV export (Owner only per Section 8: "Owner: full access including users, settings and data export")
export async function GET(request: Request) {
  const auth = await requireAdminSession('OWNER');
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const kind = searchParams.get('kind') === 'course' ? 'course' : 'contact';
  const db = readDb();

  const escapeCsv = (val: unknown) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };

  let csv = '';
  if (kind === 'contact') {
    const headers = [
      'ID',
      'Type',
      'Name',
      'Email',
      'Phone',
      'Service',
      'Subject',
      'Budget',
      'Timeline',
      'Status',
      'CreatedAt',
      'Message',
    ];
    const rows = db.contactEnquiries.map((e) =>
      [
        e.id,
        e.type,
        e.name,
        e.email,
        e.phone,
        e.service || '',
        e.subject,
        e.budgetRange || '',
        e.timeline || '',
        e.status,
        e.createdAt,
        e.message,
      ]
        .map(escapeCsv)
        .join(',')
    );
    csv = [headers.join(','), ...rows].join('\n');
  } else {
    const headers = [
      'ID',
      'Course',
      'Name',
      'Email',
      'Phone',
      'PreferredMode',
      'Experience',
      'Status',
      'CreatedAt',
      'Message',
    ];
    const rows = db.courseEnquiries.map((e) =>
      [
        e.id,
        e.courseTitle,
        e.name,
        e.email,
        e.phone,
        e.preferredMode,
        e.experienceLevel,
        e.status,
        e.createdAt,
        e.message,
      ]
        .map(escapeCsv)
        .join(',')
    );
    csv = [headers.join(','), ...rows].join('\n');
  }

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="hartitudeh-${kind}-enquiries.csv"`,
    },
  });
}
