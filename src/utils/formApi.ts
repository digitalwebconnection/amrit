export const PHONE_REGEX = /^[0-9]{10}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB
export const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(normalizePhone(phone));
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length > 0 && trimmed.length <= 254 && EMAIL_REGEX.test(trimmed);
}

export function isValidResumeFile(file: File | null | undefined): string | null {
  if (!file || file.size === 0) {
    return 'Please upload your resume.';
  }
  if (file.size > MAX_RESUME_BYTES) {
    return 'Resume file must be 4 MB or smaller.';
  }
  const lower = file.name.toLowerCase();
  if (!ALLOWED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
    return 'Only PDF, DOC, or DOCX files are allowed.';
  }
  return null;
}

interface ApiResponse {
  ok?: boolean;
  message?: string;
  error?: string;
}

async function parseApiResponse(res: Response): Promise<void> {
  let data: ApiResponse = {};
  try {
    data = (await res.json()) as ApiResponse;
  } catch {
    // Non-JSON response (e.g., 502 HTML or local Vite fallback)
  }

  if (!res.ok || !data.ok) {
    throw new Error(data.error || `Request failed (${res.status}). Please try again.`);
  }
}

export async function submitJsonForm(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<void> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  await parseApiResponse(res);
}

export async function submitMultipartForm(
  endpoint: string,
  formData: FormData
): Promise<void> {
  const res = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });
  await parseApiResponse(res);
}
