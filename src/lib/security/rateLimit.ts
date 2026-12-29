// Sliding-window in-memory rate limiter & file validation utilities

interface RateRecord {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateRecord>();

export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || now > existing.resetAt) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  buckets.set(key, existing);
  return { allowed: true, remaining: limit - existing.count, resetAt: existing.resetAt };
}

export function getClientIdentifier(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  return realIp || 'local-client';
}

export const ALLOWED_ATTACHMENT_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5MB

export function validateAttachmentMetadata(file?: {
  name: string;
  size: number;
  type: string;
}): string | null {
  if (!file) return null;
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return 'Attachment must be 5 MB or smaller.';
  }
  if (!ALLOWED_ATTACHMENT_TYPES.includes(file.type)) {
    return 'Supported attachment formats are PDF, DOC, DOCX, PNG, JPG, and WEBP.';
  }
  if (/[<>:"/\\|?*]/.test(file.name)) {
    return 'Invalid characters in attachment file name.';
  }
  return null;
}
