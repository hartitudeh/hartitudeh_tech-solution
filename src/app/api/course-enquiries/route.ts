import { NextResponse } from 'next/server';
import { courseEnquirySchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIdentifier } from '@/lib/security/rateLimit';
import { createCourseEnquiry, getPublishedCourses } from '@/lib/db/store';
import { sendEnquiryNotification } from '@/lib/notifications/mailer';

export async function POST(request: Request) {
  try {
    const clientIp = getClientIdentifier(request);
    const rate = checkRateLimit(`course-enquiries:${clientIp}`, 6, 120_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many requests. Please wait a minute and try again.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    if (body?.websiteHoneypot && String(body.websiteHoneypot).trim().length > 0) {
      return NextResponse.json({
        success: true,
        data: { id: 'accepted' },
      });
    }

    const parsed = courseEnquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          success: false,
          error: 'Please check the required registration fields.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const courses = getPublishedCourses();
    const matchedCourse = courses.find(
      (c) => c.id === data.courseId || c.slug === data.courseId
    );
    const courseTitle = matchedCourse ? matchedCourse.title : data.courseId;

    const created = await createCourseEnquiry({
      courseId: matchedCourse ? matchedCourse.id : data.courseId,
      courseTitle,
      name: data.name,
      email: data.email,
      phone: data.phone,
      preferredMode: data.preferredMode,
      experienceLevel: data.experienceLevel,
      message: data.message,
      consent: data.consent,
      source: data.source,
    });

    await sendEnquiryNotification({
      subject: `[Tech Academy Registration Interest] ${courseTitle} — ${data.name}`,
      replyTo: data.email,
      summaryLines: [
        `Reference ID: ${created.id}`,
        `Course: ${courseTitle}`,
        `Applicant: ${data.name}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${data.phone}`,
        `Preferred Mode: ${data.preferredMode}`,
        `Experience Level: ${data.experienceLevel}`,
        `Notes: ${data.message || 'None provided'}`,
      ],
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: created.id,
          courseTitle,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[api/course-enquiries] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to submit registration right now. Please try again shortly.',
      },
      { status: 500 }
    );
  }
}
