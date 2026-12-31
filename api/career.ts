import {
  ALLOWED_RESUME_EXTENSIONS,
  ALLOWED_RESUME_MIME_TYPES,
  MAX_RESUME_BYTES,
  cleanText,
  escapeHtml,
  getResendClient,
  isSpamSubmission,
  isValidEmail,
  jsonResponse,
} from './_lib/helpers.js';

export async function POST(request: Request): Promise<Response> {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid multipart form data.' }, 400);
  }

  const website = formData.get('website');
  const startedAt = formData.get('startedAt');
  if (isSpamSubmission(website, startedAt)) {
    return jsonResponse({ ok: false, error: 'Submission rejected by spam check.' }, 400);
  }

  const name = cleanText(formData.get('name'), 120);
  const email = cleanText(formData.get('email'), 254);
  const subject = cleanText(formData.get('subject'), 200);
  const resumeEntry = formData.get('resume');

  if (!name) {
    return jsonResponse({ ok: false, error: 'Your name is required.' }, 400);
  }
  if (!isValidEmail(email)) {
    return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }
  if (!subject) {
    return jsonResponse({ ok: false, error: 'Subject is required.' }, 400);
  }
  if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
    return jsonResponse({ ok: false, error: 'Please attach your resume file.' }, 400);
  }
  if (resumeEntry.size > MAX_RESUME_BYTES) {
    return jsonResponse(
      { ok: false, error: 'Resume file must be 4 MB or smaller.' },
      400
    );
  }

  const lowerName = resumeEntry.name.toLowerCase();
  const hasAllowedExtension = ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAllowedMime =
    !resumeEntry.type || ALLOWED_RESUME_MIME_TYPES.has(resumeEntry.type);

  if (!hasAllowedExtension || !hasAllowedMime) {
    return jsonResponse(
      { ok: false, error: 'Only PDF, DOC, or DOCX resume files are allowed.' },
      400
    );
  }

  const config = getResendClient();
  if (!config) {
    return jsonResponse(
      { ok: false, error: 'Email service is not configured on the server.' },
      500
    );
  }

  try {
    const buffer = Buffer.from(await resumeEntry.arrayBuffer());
    const safeFilename = resumeEntry.name.replace(/[^a-zA-Z0-9._-]/g, '_');

    const { error } = await config.resend.emails.send({
      from: config.mailFrom,
      to: [config.hrTo],
      replyTo: email,
      subject: `Career Application: ${subject} — ${name}`,
      html: `
        <h2>New Career Application</h2>
        <p><strong>Candidate Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject / Role:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Resume Attached:</strong> ${escapeHtml(safeFilename)}</p>
      `,
      attachments: [
        {
          filename: safeFilename,
          content: buffer,
        },
      ],
    });

    if (error) {
      console.error('Resend career error:', error);
      return jsonResponse(
        { ok: false, error: 'Unable to submit your application right now. Please try again.' },
        502
      );
    }

    return jsonResponse({ ok: true, message: 'Application submitted successfully.' });
  } catch (err) {
    console.error('Career API error:', err);
    return jsonResponse(
      { ok: false, error: 'Server error while submitting application. Please try again.' },
      500
    );
  }
}
