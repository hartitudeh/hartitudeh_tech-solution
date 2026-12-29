// Core domain types and API contracts for HARTITUDEH TECH SOLUTIONS

export type PublishStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED';

export type AdminRole = 'OWNER' | 'ADMIN' | 'EDITOR';

export type PortfolioCategory =
  | 'Web'
  | 'Branding'
  | 'Graphics'
  | 'Video'
  | 'Print'
  | 'Other';

export type EnquiryType = 'CONTACT' | 'QUOTE';

export type EnquiryStatus = 'NEW' | 'IN_REVIEW' | 'RESPONDED' | 'CLOSED' | 'ARCHIVED';

export interface SEOFields {
  metaTitle: string;
  metaDescription: string;
  ogImage?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  summary: string;
  image: string;
  iconKey: string;
  sortOrder: number;
  published: boolean;
}

export interface Service {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  shortTitle: string;
  tagline: string;
  intro: string;
  customerProblem: string;
  content: string;
  capabilities: string[];
  deliverables: string[];
  exclusions: string[];
  process: ProcessStep[];
  faqs: FAQItem[];
  primaryCtaLabel: string;
  quoteServiceKey: string;
  heroImage: string;
  iconKey: string;
  sortOrder: number;
  seo: SEOFields;
  status: PublishStatus;
  updatedAt: string;
}

export interface ProjectMedia {
  url: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  serviceSlug: string;
  clientLabel: string;
  isSamplePlaceholder: boolean;
  summary: string;
  context: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcomes: string[];
  coverImage: string;
  media: ProjectMedia[];
  featured: boolean;
  sortOrder: number;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CourseModule {
  weekOrUnit: string;
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  level: 'Beginner' | 'Beginner to Intermediate' | 'Intermediate';
  duration: string;
  format: string;
  deliveryMode: 'In-Person (Ajah, Lagos)' | 'Live Online' | 'Hybrid (Ajah & Online)';
  prerequisites: string;
  intake: string;
  fee: string;
  feeApproved: boolean;
  requiredTools: string[];
  outcomes: string[];
  curriculum: CourseModule[];
  faqs: FAQItem[];
  coverImage: string;
  featured: boolean;
  sortOrder: number;
  status: PublishStatus;
  updatedAt: string;
}

export interface CourseEnquiry {
  id: string;
  courseId: string;
  courseTitle: string;
  name: string;
  email: string;
  phone: string;
  preferredMode: string;
  experienceLevel: string;
  message: string;
  consent: boolean;
  source: string;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactEnquiry {
  id: string;
  type: EnquiryType;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  subject: string;
  service?: string;
  budgetRange?: string;
  timeline?: string;
  preferredContact?: string;
  attachmentName?: string;
  attachmentSize?: number;
  attachmentType?: string;
  message: string;
  source: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string[];
  category: string;
  author: string;
  authorRole: string;
  readTime: string;
  coverImage: string;
  seo: SEOFields;
  status: PublishStatus;
  publishedAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  roleCompany: string;
  quote: string;
  serviceContext: string;
  image?: string;
  permissionConfirmed: boolean;
  isPlaceholder: boolean;
  status: PublishStatus;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
  lastLogin: string | null;
}

export type PublicAdminUser = Omit<AdminUser, 'passwordHash'>;

export interface AuditLog {
  id: string;
  actorId: string;
  actorEmail: string;
  actorRole: AdminRole;
  action: string;
  entity: string;
  entityId: string;
  summary: string;
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  address: string;
  mapDirectionsUrl: string;
  primaryPhone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  email: string;
  notificationRecipient: string;
  businessHours: string;
  footerSummary: string;
  socials: {
    instagram: string;
    linkedin: string;
    facebook: string;
    x: string;
    youtube: string;
  };
  updatedAt: string;
}

export interface DatabaseSchema {
  serviceCategories: ServiceCategory[];
  services: Service[];
  projects: Project[];
  courses: Course[];
  courseEnquiries: CourseEnquiry[];
  contactEnquiries: ContactEnquiry[];
  articles: Article[];
  testimonials: Testimonial[];
  adminUsers: AdminUser[];
  auditLogs: AuditLog[];
  siteSettings: SiteSettings;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  fieldErrors?: Record<string, string>;
}
