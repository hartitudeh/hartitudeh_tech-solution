import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  AdminRole,
  AdminUser,
  Article,
  AuditLog,
  ContactEnquiry,
  Course,
  CourseEnquiry,
  DatabaseSchema,
  EnquiryStatus,
  Project,
  Service,
  SiteSettings,
  Testimonial,
} from '@/types';
import { createSeedDatabase } from './seed';

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

let memoryCache: DatabaseSchema | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function ensureDatabaseSync(): DatabaseSchema {
  if (memoryCache) return memoryCache;

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      memoryCache = JSON.parse(raw) as DatabaseSchema;
      return memoryCache;
    }
  } catch (err) {
    console.warn('[db] Unable to read persisted DB, regenerating seed:', err);
  }

  const seeded = createSeedDatabase();
  memoryCache = seeded;
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(seeded, null, 2), 'utf8');
  } catch (err) {
    console.warn('[db] Running with in-memory fallback (filesystem read-only):', err);
  }
  return seeded;
}

async function persistDatabase(db: DatabaseSchema): Promise<void> {
  memoryCache = db;
  writeQueue = writeQueue.then(async () => {
    try {
      await fs.promises.mkdir(DATA_DIR, { recursive: true });
      const tmpFile = `${DB_FILE}.tmp`;
      await fs.promises.writeFile(tmpFile, JSON.stringify(db, null, 2), 'utf8');
      await fs.promises.rename(tmpFile, DB_FILE);
    } catch (err) {
      console.warn('[db] Could not flush db to disk (memory state kept):', err);
    }
  });
  await writeQueue;
}

export function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(6).toString('hex')}`;
}

export function readDb(): DatabaseSchema {
  return ensureDatabaseSync();
}

export async function mutateDb<T>(
  mutator: (db: DatabaseSchema) => T | Promise<T>
): Promise<T> {
  const db = ensureDatabaseSync();
  const result = await mutator(db);
  await persistDatabase(db);
  return result;
}

export function appendAuditLog(
  db: DatabaseSchema,
  entry: {
    actorId: string;
    actorEmail: string;
    actorRole: AdminRole;
    action: string;
    entity: string;
    entityId: string;
    summary: string;
  }
): AuditLog {
  const log: AuditLog = {
    id: generateId('audit'),
    ...entry,
    createdAt: new Date().toISOString(),
  };
  db.auditLogs.unshift(log);
  if (db.auditLogs.length > 250) {
    db.auditLogs = db.auditLogs.slice(0, 250);
  }
  return log;
}

// Public read queries (return ONLY published/approved records)

export function getSiteSettings(): SiteSettings {
  return readDb().siteSettings;
}

export function getPublishedServiceCategories() {
  return readDb()
    .serviceCategories.filter((c) => c.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedServices(): Service[] {
  return readDb()
    .services.filter((s) => s.status === 'PUBLISHED')
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedServiceBySlug(slug: string): Service | undefined {
  return readDb().services.find(
    (s) => s.slug === slug && s.status === 'PUBLISHED'
  );
}

export function getPublishedProjects(category?: string): Project[] {
  const all = readDb()
    .projects.filter((p) => p.status === 'PUBLISHED')
    .sort((a, b) => a.sortOrder - b.sortOrder);
  if (!category || category === 'All') return all;
  return all.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((p) => p.featured).slice(0, 6);
}

export function getPublishedProjectBySlug(slug: string): Project | undefined {
  return readDb().projects.find(
    (p) => p.slug === slug && p.status === 'PUBLISHED'
  );
}

export function getPublishedCourses(): Course[] {
  return readDb()
    .courses.filter((c) => c.status === 'PUBLISHED')
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedCourseBySlug(slug: string): Course | undefined {
  return readDb().courses.find(
    (c) => c.slug === slug && c.status === 'PUBLISHED'
  );
}

export function getPublishedArticles(options?: {
  category?: string;
  query?: string;
}): Article[] {
  const now = Date.now();
  let items = readDb()
    .articles.filter((a) => {
      if (a.status === 'PUBLISHED') return true;
      if (a.status === 'SCHEDULED' && Date.parse(a.publishedAt) <= now) return true;
      return false;
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  if (options?.category && options.category !== 'All') {
    items = items.filter(
      (a) => a.category.toLowerCase() === options.category!.toLowerCase()
    );
  }
  if (options?.query && options.query.trim()) {
    const q = options.query.trim().toLowerCase();
    items = items.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }
  return items;
}

export function getPublishedArticleBySlug(slug: string): Article | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getApprovedTestimonials(): Testimonial[] {
  return readDb().testimonials.filter(
    (t) => t.status === 'PUBLISHED' && t.permissionConfirmed && !t.isPlaceholder
  );
}

// Enquiry creation helpers

export async function createContactEnquiry(
  input: Omit<ContactEnquiry, 'id' | 'status' | 'internalNotes' | 'createdAt' | 'updatedAt'>
): Promise<ContactEnquiry> {
  const now = new Date().toISOString();
  const record: ContactEnquiry = {
    ...input,
    id: generateId('enq'),
    status: 'NEW',
    internalNotes: '',
    createdAt: now,
    updatedAt: now,
  };
  await mutateDb((db) => {
    db.contactEnquiries.unshift(record);
  });
  return record;
}

export async function createCourseEnquiry(
  input: Omit<CourseEnquiry, 'id' | 'status' | 'internalNotes' | 'createdAt' | 'updatedAt'>
): Promise<CourseEnquiry> {
  const now = new Date().toISOString();
  const record: CourseEnquiry = {
    ...input,
    id: generateId('cenq'),
    status: 'NEW',
    internalNotes: '',
    createdAt: now,
    updatedAt: now,
  };
  await mutateDb((db) => {
    db.courseEnquiries.unshift(record);
  });
  return record;
}

// Admin lookup helpers
export function findAdminByEmail(email: string): AdminUser | undefined {
  return readDb().adminUsers.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase()
  );
}

export function findAdminById(id: string): AdminUser | undefined {
  return readDb().adminUsers.find((u) => u.id === id);
}

export async function updateEnquiryStatusAndNotes(
  kind: 'contact' | 'course',
  id: string,
  status: EnquiryStatus,
  internalNotes: string
) {
  return mutateDb((db) => {
    const now = new Date().toISOString();
    if (kind === 'contact') {
      const target = db.contactEnquiries.find((e) => e.id === id);
      if (!target) return null;
      target.status = status;
      target.internalNotes = internalNotes;
      target.updatedAt = now;
      return target;
    } else {
      const target = db.courseEnquiries.find((e) => e.id === id);
      if (!target) return null;
      target.status = status;
      target.internalNotes = internalNotes;
      target.updatedAt = now;
      return target;
    }
  });
}
