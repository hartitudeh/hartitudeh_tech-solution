import { NextResponse } from 'next/server';
import { contactEnquirySchema } from '@/lib/validation/schemas';
import {
  checkRateLimit,
  getClientIdentifier,
  validateAttachmentMetadata,
} from '@/lib/security/rateLimit';
import { createContactEnquiry } from '@/lib/db/store';
import { sendEnquiryNotification } from '@/lib/notifications/mailer';

export async function POST(request: Request) {
  try {
    const clientIp = getClientIdentifier(request);
    const rate = checkRateLimit(`enquiries:${clientIp}`, 6, 120_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Too many submissions in a short period. Please wait a minute and try again.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Silent honeypot protection against automated bots
    if (body?.websiteHoneypot && String(body.websiteHoneypot).trim().length > 0) {
      return NextResponse.json({
        success: true,
        data: { id: 'accepted', message: 'Thank you for reaching out.' },
      });
    }

    const parsed = contactEnquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          success: false,
          error: 'Please review the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.attachmentName) {
      const attachErr = validateAttachmentMetadata({
        name: data.attachmentName,
        size: data.attachmentSize || 0,
        type: data.attachmentType || '',
      });
      if (attachErr) {
        return NextResponse.json(
          {
            success: false,
            error: attachErr,
            fieldErrors: { attachment: attachErr },
          },
          { status: 400 }
        );
      }
    }

    const created = await createContactEnquiry({
      type: data.type,
      name: data.name,
      email: data.email,
      phone: data.phone,
      organization: data.organization || undefined,
      subject: data.subject,
      service: data.service || undefined,
      budgetRange: data.budgetRange || undefined,
      timeline: data.timeline || undefined,
      preferredContact: data.preferredContact,
      attachmentName: data.attachmentName,
      attachmentSize: data.attachmentSize,
      attachmentType: data.attachmentType,
      message: data.message,
      source: data.source,
      consent: data.consent,
    });

    await sendEnquiryNotification({
      subject: `[${data.type === 'QUOTE' ? 'Quote Request' : 'Contact Enquiry'}] ${data.subject} — ${data.name}`,
      replyTo: data.email,
      summaryLines: [
        `Reference ID: ${created.id}`,
        `Type: ${data.type}`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        data.organization ? `Organisation: ${data.organization}` : '',
        data.service ? `Service: ${data.service}` : '',
        data.budgetRange ? `Budget Range: ${data.budgetRange}` : '',
        data.timeline ? `Desired Timeline: ${data.timeline}` : '',
        `Preferred Contact: ${data.preferredContact}`,
        data.attachmentName ? `Attachment Noted: ${data.attachmentName}` : '',
        `Source: ${data.source}`,
        `Message:\n${data.message}`,
      ].filter(Boolean),
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: created.id,
          type: created.type,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[api/enquiries] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to submit your enquiry right now. Please try again or reach us via WhatsApp.',
      },
      { status: 500 }
    );
  }
}
