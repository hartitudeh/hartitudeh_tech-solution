import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guard';
import { hasRequiredRole, toPublicAdminUser } from '@/lib/auth/crypto';
import { readDb } from '@/lib/db/store';

export async function GET() {
  const auth = await requireAdminSession('EDITOR');
  if (!auth.ok) return auth.response;

  const db = readDb();
  const isAdminOrOwner = hasRequiredRole(auth.session.role, 'ADMIN');
  const isOwner = auth.session.role === 'OWNER';

  return NextResponse.json({
    success: true,
    data: {
      currentUser: {
        id: auth.session.sub,
        name: auth.session.name,
        email: auth.session.email,
        role: auth.session.role,
      },
      summary: {
        totalContactEnquiries: isAdminOrOwner ? db.contactEnquiries.length : null,
        newContactEnquiries: isAdminOrOwner
          ? db.contactEnquiries.filter((e) => e.status === 'NEW').length
          : null,
        totalCourseEnquiries: isAdminOrOwner ? db.courseEnquiries.length : null,
        newCourseEnquiries: isAdminOrOwner
          ? db.courseEnquiries.filter((e) => e.status === 'NEW').length
          : null,
        publishedServices: db.services.filter((s) => s.status === 'PUBLISHED').length,
        publishedProjects: db.projects.filter((p) => p.status === 'PUBLISHED').length,
        publishedCourses: db.courses.filter((c) => c.status === 'PUBLISHED').length,
        publishedArticles: db.articles.filter((a) => a.status === 'PUBLISHED').length,
      },
      serviceCategories: db.serviceCategories,
      services: db.services,
      projects: db.projects,
      courses: db.courses,
      articles: db.articles,
      testimonials: db.testimonials,
      contactEnquiries: isAdminOrOwner ? db.contactEnquiries : [],
      courseEnquiries: isAdminOrOwner ? db.courseEnquiries : [],
      siteSettings: isAdminOrOwner ? db.siteSettings : null,
      adminUsers: isOwner ? db.adminUsers.map(toPublicAdminUser) : [],
      auditLogs: isAdminOrOwner ? db.auditLogs.slice(0, 50) : [],
    },
  });
}
