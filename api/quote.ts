import {
  cleanText,
  escapeHtml,
  getResendClient,
  isSpamSubmission,
  isValidEmail,
  isValidPhone,
  jsonResponse,
  normalizePhone,
} from './_lib/helpers.js';

interface QuotePayload {
  type?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  service?: unknown;
  city?: unknown;
  product?: unknown;
  quantity?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

export async function POST(request: Request): Promise<Response> {
  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  if (isSpamSubmission(body.website, body.startedAt)) {
    return jsonResponse({ ok: false, error: 'Submission rejected by spam check.' }, 400);
  }

  const type = cleanText(body.type, 20);
  if (type !== 'quote' && type !== 'enquiry' && type !== 'newsletter') {
    return jsonResponse({ ok: false, error: 'Invalid submission type.' }, 400);
  }

  const config = getResendClient();
  if (!config) {
    return jsonResponse(
      { ok: false, error: 'Email service is not configured on the server.' },
      500
    );
  }

  let subject = '';
  let html = '';
  let replyTo: string | undefined;

  if (type === 'newsletter') {
    const email = cleanText(body.email, 254);
    if (!isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    replyTo = email;
    subject = `New Newsletter Subscription — ${email}`;
    html = `
      <h2>New Newsletter Subscriber</h2>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Submitted At:</strong> ${escapeHtml(new Date().toISOString())}</p>
    `;
  } else if (type === 'quote') {
    const name = cleanText(body.name, 120);
    const phone = normalizePhone(body.phone);
    const email = cleanText(body.email, 254);
    const service = cleanText(body.service, 200);
    const message = cleanText(body.message, 2000);

    if (!name) {
      return jsonResponse({ ok: false, error: 'Full name is required.' }, 400);
    }
    if (!isValidPhone(phone)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid 10-digit phone number.' }, 400);
    }
    if (email && !isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }
    if (!service) {
      return jsonResponse({ ok: false, error: 'Please select a service or product.' }, 400);
    }

    replyTo = email || undefined;
    subject = `New Quote Request: ${service} — ${name}`;
    html = `
      <h2>New Quote Request</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email || 'Not provided')}</p>
      <p><strong>Service / Product:</strong> ${escapeHtml(service)}</p>
      <p><strong>Project Details:</strong><br/>${escapeHtml(message || 'None').replace(/\n/g, '<br/>')}</p>
    `;
  } else {
    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 254);
    const phone = normalizePhone(body.phone);
    const city = cleanText(body.city, 120);
    const product = cleanText(body.product, 200);
    const quantity = cleanText(body.quantity, 120);
    const message = cleanText(body.message, 2000);

    if (!name) {
      return jsonResponse({ ok: false, error: 'Full name or company is required.' }, 400);
    }
    if (!isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }
    if (!isValidPhone(phone)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid 10-digit phone number.' }, 400);
    }
    if (!city) {
      return jsonResponse({ ok: false, error: 'City is required.' }, 400);
    }
    if (!product) {
      return jsonResponse({ ok: false, error: 'Product selection is required.' }, 400);
    }

    replyTo = email;
    subject = `New Product Enquiry: ${product} (${city}) — ${name}`;
    html = `
      <h2>New Product / Wholesale Enquiry</h2>
      <p><strong>Name / Company:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>City:</strong> ${escapeHtml(city)}</p>
      <p><strong>Product:</strong> ${escapeHtml(product)}</p>
      <p><strong>Quantity / kW:</strong> ${escapeHtml(quantity || 'Not specified')}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(message || 'None').replace(/\n/g, '<br/>')}</p>
    `;
  }

  try {
    const { error } = await config.resend.emails.send({
      from: config.mailFrom,
      to: [config.leadsTo],
      ...(replyTo ? { replyTo } : {}),
      subject,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return jsonResponse(
        { ok: false, error: 'Unable to send your request right now. Please try again.' },
        502
      );
    }

    return jsonResponse({ ok: true, message: 'Submitted successfully.' });
  } catch (err) {
    console.error('Quote API error:', err);
    return jsonResponse(
      { ok: false, error: 'Server error while sending email. Please try again.' },
      500
    );
  }
}
