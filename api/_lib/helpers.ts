import { Resend } from 'resend';

export const PHONE_REGEX = /^[0-9]{10}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB
export const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;
export const ALLOWED_RESUME_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function normalizePhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\D/g, '');
}

export function isValidPhone(value: unknown): boolean {
  return PHONE_REGEX.test(normalizePhone(value));
}

export function isValidEmail(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length <= 254 && EMAIL_REGEX.test(trimmed);
}

export function isSpamSubmission(honeypot: unknown, startedAt: unknown): boolean {
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return true;
  }
  const ts = typeof startedAt === 'string' ? Number(startedAt) : startedAt;
  if (typeof ts !== 'number' || !Number.isFinite(ts)) {
    return true;
  }
  const elapsed = Date.now() - ts;
  return elapsed < 1200;
}

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const mailFrom = process.env.MAIL_FROM?.trim();
  const leadsTo = process.env.LEADS_TO_EMAIL?.trim();
  const hrTo = process.env.HR_TO_EMAIL?.trim() || leadsTo;

  if (!apiKey || !mailFrom || !leadsTo) {
    return null;
  }

  return {
    resend: new Resend(apiKey),
    mailFrom,
    leadsTo,
    hrTo: hrTo!,
  };
}
