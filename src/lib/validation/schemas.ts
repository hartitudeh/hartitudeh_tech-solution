import { z } from 'zod';

export const contactEnquirySchema = z.object({
  type: z.enum(['CONTACT', 'QUOTE']).default('CONTACT'),
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a valid phone or WhatsApp number.')
    .max(30),
  organization: z.string().trim().max(140).optional().default(''),
  subject: z.string().trim().min(3, 'Please provide a brief subject.').max(180),
  service: z.string().trim().max(120).optional().default(''),
  budgetRange: z.string().trim().max(80).optional().default(''),
  timeline: z.string().trim().max(80).optional().default(''),
  preferredContact: z
    .enum(['Email', 'Phone Call', 'WhatsApp'])
    .optional()
    .default('WhatsApp'),
  attachmentName: z.string().trim().max(200).optional(),
  attachmentSize: z.number().int().nonnegative().max(5 * 1024 * 1024).optional(),
  attachmentType: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a few details about your enquiry or project (at least 10 characters).')
    .max(4000),
  source: z.string().trim().max(160).optional().default('website'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm consent so our team can respond to your enquiry.',
  }),
  websiteHoneypot: z.string().max(0).optional().default(''),
});

export const courseEnquirySchema = z.object({
  courseId: z.string().trim().min(1, 'Please choose a course.'),
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a valid phone or WhatsApp number.')
    .max(30),
  preferredMode: z.string().trim().min(2, 'Please select a preferred learning mode.').max(80),
  experienceLevel: z.string().trim().max(80).optional().default('Beginner'),
  message: z.string().trim().max(2000).optional().default(''),
  source: z.string().trim().max(160).optional().default('/academy/register'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm consent so the Tech Academy team can contact you.',
  }),
  websiteHoneypot: z.string().max(0).optional().default(''),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid admin email.'),
  password: z.string().min(6, 'Enter your password.'),
});

export const serviceUpsertSchema = z.object({
  id: z.string().optional(),
  categoryId: z.string().min(1),
  title: z.string().trim().min(3).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  shortTitle: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(3).max(200),
  intro: z.string().trim().min(10).max(1000),
  customerProblem: z.string().trim().min(10).max(1200),
  content: z.string().trim().min(10).max(4000),
  capabilities: z.array(z.string().trim().min(2)).min(1),
  deliverables: z.array(z.string().trim().min(2)).min(1),
  exclusions: z.array(z.string().trim()).default([]),
  primaryCtaLabel: z.string().trim().min(2).max(80),
  quoteServiceKey: z.string().trim().min(2).max(80),
  heroImage: z.string().trim().min(1),
  iconKey: z.string().trim().default('code'),
  sortOrder: z.number().int().min(0).default(0),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']).default('PUBLISHED'),
  metaTitle: z.string().trim().optional(),
  metaDescription: z.string().trim().optional(),
});

export const projectUpsertSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  category: z.enum(['Web', 'Branding', 'Graphics', 'Video', 'Print', 'Other']),
  serviceSlug: z.string().trim().default('web-development'),
  clientLabel: z.string().trim().min(2).max(120),
  isSamplePlaceholder: z.boolean().default(true),
  summary: z.string().trim().min(10).max(600),
  context: z.string().trim().min(10).max(1500),
  challenge: z.string().trim().min(10).max(1500),
  approach: z.string().trim().min(10).max(1500),
  deliverables: z.array(z.string().trim().min(2)).min(1),
  outcomes: z.array(z.string().trim().min(2)).min(1),
  coverImage: z.string().trim().min(1),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).default(0),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']).default('PUBLISHED'),
});

export const courseUpsertSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  summary: z.string().trim().min(10).max(600),
  description: z.string().trim().min(10).max(2000),
  level: z.enum(['Beginner', 'Beginner to Intermediate', 'Intermediate']),
  duration: z.string().trim().min(2).max(80),
  format: z.string().trim().min(2).max(100),
  deliveryMode: z.enum([
    'In-Person (Ajah, Lagos)',
    'Live Online',
    'Hybrid (Ajah & Online)',
  ]),
  prerequisites: z.string().trim().min(2).max(300),
  intake: z.string().trim().min(2).max(120),
  fee: z.string().trim().min(2).max(120),
  feeApproved: z.boolean().default(false),
  requiredTools: z.array(z.string().trim().min(1)).default([]),
  outcomes: z.array(z.string().trim().min(2)).min(1),
  coverImage: z.string().trim().min(1),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).default(0),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']).default('PUBLISHED'),
});

export const articleUpsertSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(4).max(180),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  excerpt: z.string().trim().min(10).max(500),
  body: z.array(z.string().trim().min(1)).min(1),
  category: z.string().trim().min(2).max(60),
  author: z.string().trim().min(2).max(100),
  authorRole: z.string().trim().min(2).max(100).default('Editorial Team'),
  readTime: z.string().trim().min(2).max(40).default('4 min read'),
  coverImage: z.string().trim().min(1),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']).default('DRAFT'),
  publishedAt: z.string().optional(),
  metaTitle: z.string().trim().optional(),
  metaDescription: z.string().trim().optional(),
});

export const testimonialUpsertSchema = z.object({
  id: z.string().optional(),
  customerName: z.string().trim().min(2).max(100),
  roleCompany: z.string().trim().min(2).max(140),
  quote: z.string().trim().min(12).max(1000),
  serviceContext: z.string().trim().min(2).max(100),
  permissionConfirmed: z.boolean(),
  isPlaceholder: z.boolean().default(false),
  status: z.enum(['DRAFT', 'PUBLISHED', 'SCHEDULED', 'ARCHIVED']).default('DRAFT'),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(['NEW', 'IN_REVIEW', 'RESPONDED', 'CLOSED', 'ARCHIVED']),
  internalNotes: z.string().max(2000).default(''),
});

export const siteSettingsUpdateSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(180),
  address: z.string().trim().min(5).max(300),
  mapDirectionsUrl: z.string().trim().url(),
  primaryPhone: z.string().trim().min(7).max(30),
  secondaryPhone: z.string().trim().max(30),
  whatsappNumber: z.string().trim().min(7).max(30),
  email: z.string().trim().email(),
  notificationRecipient: z.string().trim().email(),
  businessHours: z.string().trim().max(180),
  footerSummary: z.string().trim().max(400),
  socials: z.object({
    instagram: z.string().trim(),
    linkedin: z.string().trim(),
    facebook: z.string().trim(),
    x: z.string().trim(),
    youtube: z.string().trim(),
  }),
});

export const adminUserCreateSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  role: z.enum(['OWNER', 'ADMIN', 'EDITOR']),
});
