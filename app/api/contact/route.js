import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const requestsByIp = new Map();
const completedSubmissions = new Map();
const inFlightSubmissions = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const SUBMISSION_DEDUPE_TTL_MS = 24 * 60 * 60 * 1000;

function pruneRequestState(now) {
  for (const [ip, timestamps] of requestsByIp) {
    const recent = timestamps.filter((timestamp) => timestamp > now - RATE_LIMIT_WINDOW_MS);
    if (recent.length) requestsByIp.set(ip, recent);
    else requestsByIp.delete(ip);
  }

  for (const [key, timestamp] of completedSubmissions) {
    if (timestamp <= now - SUBMISSION_DEDUPE_TTL_MS) completedSubmissions.delete(key);
  }
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Please submit a valid contact request.' },
        { status: 400 }
      );
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: 'Please submit a valid contact request.' },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      practiceName,
      companyName,
      message,
      website,
      submissionId,
      gclid,
      gbraid,
      wbraid,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      utm_content,
      landing_page,
      referrer,
    } = body || {};

    if (website) {
      return NextResponse.json({ success: true });
    }

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !emailPattern.test(email.trim()) ||
      name.trim().length > 100 ||
      email.trim().length > 254 ||
      message.trim().length > 5000 ||
      (phone != null && (typeof phone !== 'string' || phone.length > 50)) ||
      (practiceName != null && (typeof practiceName !== 'string' || practiceName.length > 150)) ||
      (companyName != null && (typeof companyName !== 'string' || companyName.length > 150))
    ) {
      return NextResponse.json(
        { success: false, error: 'Please check the name, email, and message fields.' },
        { status: 400 }
      );
    }

    const forwarded = request.headers.get('x-forwarded-for');
    const ip = (forwarded || request.headers.get('x-real-ip') || 'unknown').split(',')[0].trim();
    const now = Date.now();
    pruneRequestState(now);

    const validSubmissionId =
      typeof submissionId === 'string' && submissionId.length > 0 && submissionId.length <= 100
        ? submissionId
        : null;
    const dedupeKey = validSubmissionId ? `${ip}:${validSubmissionId}` : null;

    if (dedupeKey && completedSubmissions.has(dedupeKey)) {
      return NextResponse.json({ success: true });
    }

    if (dedupeKey && inFlightSubmissions.has(dedupeKey)) {
      await inFlightSubmissions.get(dedupeKey);
      return NextResponse.json({ success: true });
    }

    const recent = requestsByIp.get(ip) || [];
    if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again shortly.' },
        { status: 429 }
      );
    }
    recent.push(now);
    requestsByIp.set(ip, recent);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safePracticeName = escapeHtml(practiceName);
    const safeCompanyName = escapeHtml(companyName);
    const safeMessage = escapeHtml(message);

    const toEmail = process.env.CONTACT_TO_EMAIL || process.env.LEAD_EMAIL || 'hello@hiredbillingsupport.com';

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'mail.hiredbillingsupport.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE === 'true' || true,
      auth: {
        user: process.env.SMTP_USER || 'hello@hiredbillingsupport.com',
        pass: process.env.SMTP_PASS,
      },
    });

    const html = `
      <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
        <h2 style="margin-bottom: 8px;">New Contact Form Submission</h2>
        <p style="margin-top: 0; color: #475569;">A visitor filled out the contact form on your website.</p>
        <ul style="padding-left: 20px;">
          <li><strong>Name:</strong> ${safeName}</li>
          <li><strong>Email:</strong> ${safeEmail}</li>
          <li><strong>Phone:</strong> ${safePhone || '—'}</li>
          <li><strong>Practice Name:</strong> ${safePracticeName || '—'}</li>
          <li><strong>Company Name:</strong> ${safeCompanyName || '—'}</li>
          <li><strong>gclid:</strong> ${escapeHtml(gclid) || '—'}</li>
          <li><strong>gbraid:</strong> ${escapeHtml(gbraid) || '—'}</li>
          <li><strong>wbraid:</strong> ${escapeHtml(wbraid) || '—'}</li>
          <li><strong>utm_source:</strong> ${escapeHtml(utm_source) || '—'}</li>
          <li><strong>utm_medium:</strong> ${escapeHtml(utm_medium) || '—'}</li>
          <li><strong>utm_campaign:</strong> ${escapeHtml(utm_campaign) || '—'}</li>
          <li><strong>utm_term:</strong> ${escapeHtml(utm_term) || '—'}</li>
          <li><strong>utm_content:</strong> ${escapeHtml(utm_content) || '—'}</li>
          <li><strong>Landing page:</strong> ${escapeHtml(landing_page) || '—'}</li>
          <li><strong>Referrer:</strong> ${escapeHtml(referrer) || '—'}</li>
        </ul>
        <div style="margin-top: 16px; padding: 16px; background: #f8fafc; border-radius: 8px;">
          <strong>Message:</strong>
          <div style="margin-top: 8px; white-space: pre-wrap;">${safeMessage}</div>
        </div>
      </div>
    `;

    const mailOptions = {
      from: process.env.SMTP_FROM || 'hello@hiredbillingsupport.com',
      to: toEmail,
      replyTo: email,
      subject: `New Contact Request from ${name.trim().replace(/[\r\n]/g, ' ')}`,
      html,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '—'}\nPractice Name: ${practiceName || '—'}\nCompany Name: ${companyName || '—'}\n\nMessage:\n${message}`,
    };

    if (dedupeKey) {
      const delivery = Promise.resolve()
        .then(() => transporter.sendMail(mailOptions))
        .then(() => {
          completedSubmissions.set(dedupeKey, Date.now());
        });
      inFlightSubmissions.set(dedupeKey, delivery);
      try {
        await delivery;
      } finally {
        inFlightSubmissions.delete(dedupeKey);
      }
    } else {
      await transporter.sendMail(mailOptions);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact route error:', error);
    return NextResponse.json(
      { success: false, error: 'Email could not be sent. Please try again.' },
      { status: 500 }
    );
  }
}
