import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { Resend } from 'resend';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '100kb' }));

// Bounded in-memory deduplication & concurrency locks for booking submissions
const inFlightSubmissionIds = new Set<string>();
const completedSubmissionIds = new Set<string>();
const recentBookingFingerprints = new Map<string, number>();

function recordCompletedSubmission(submissionId: string, fingerprint: string): void {
  if (submissionId) {
    completedSubmissionIds.add(submissionId);
    if (completedSubmissionIds.size > 500) {
      const oldest = completedSubmissionIds.values().next().value;
      if (oldest) completedSubmissionIds.delete(oldest);
    }
  }
  const now = Date.now();
  recentBookingFingerprints.set(fingerprint, now);
  if (recentBookingFingerprints.size > 500) {
    for (const [key, ts] of recentBookingFingerprints.entries()) {
      if (now - ts > 60_000) recentBookingFingerprints.delete(key);
    }
  }
}

function isDuplicateFingerprint(fingerprint: string): boolean {
  const prevTs = recentBookingFingerprints.get(fingerprint);
  if (!prevTs) return false;
  if (Date.now() - prevTs <= 60_000) {
    return true;
  }
  recentBookingFingerprints.delete(fingerprint);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^[+\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function isValidCalendarIsoDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

function isMondayIsoDate(dateStr: string): boolean {
  if (!isValidCalendarIsoDate(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 1;
}

function getTodayKenyaIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function generateBookingReference(): string {
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  const dateTag = getTodayKenyaIso().replace(/-/g, '').slice(2);
  return `GP-${dateTag}-${suffix}`;
}

async function sendResendEmail(params: {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}): Promise<{ ok: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();

  if (!apiKey || !from) {
    return { ok: false, error: 'Missing server email configuration.' };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [params.to],
      subject: params.subject,
      html: params.html,
      ...(params.text ? { text: params.text } : {}),
      ...(params.replyTo ? { replyTo: params.replyTo } : {}),
    });

    if (error) {
      return { ok: false, error: error.message || 'Email provider rejected the request.' };
    }

    return { ok: true, id: data?.id };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unexpected email transport failure.';
    return { ok: false, error: msg };
  }
}

app.post('/api/bookings', async (req: Request, res: Response) => {
  const body = req.body ?? {};
  const fullName = String(body.fullName ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const email = String(body.email ?? '').trim();
  const selectedService = String(body.selectedService ?? '').trim();
  const preferredDate = String(body.preferredDate ?? '').trim();
  const preferredTime = String(body.preferredTime ?? '').trim();
  const notes = String(body.notes ?? '').trim();
  const submissionId = String(body.submissionId ?? '').trim();

  if (fullName.length < 2 || fullName.length > 120) {
    res.status(400).json({ error: 'Please provide a valid full name (at least 2 characters).' });
    return;
  }
  if (!isValidPhone(phone)) {
    res.status(400).json({ error: 'Please provide a valid phone or WhatsApp number (7 to 15 digits).' });
    return;
  }
  if (!isValidEmail(email) || email.length > 254) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (!selectedService || selectedService.length > 200) {
    res.status(400).json({ error: 'Please select a service.' });
    return;
  }
  if (!isValidCalendarIsoDate(preferredDate)) {
    res.status(400).json({ error: 'Please provide a valid preferred appointment date (YYYY-MM-DD).' });
    return;
  }
  const todayIso = getTodayKenyaIso();
  if (preferredDate < todayIso) {
    res.status(400).json({ error: 'Preferred appointment date cannot be in the past.' });
    return;
  }
  if (isMondayIsoDate(preferredDate)) {
    res.status(400).json({ error: 'GEE PALACE SPA is closed on Mondays. Please choose a date from Tuesday to Sunday.' });
    return;
  }
  if (!preferredTime || preferredTime.length > 40) {
    res.status(400).json({ error: 'Please select a preferred appointment time.' });
    return;
  }
  if (notes.length > 1500) {
    res.status(400).json({ error: 'Additional notes must be 1500 characters or fewer.' });
    return;
  }

  const fingerprint = `${email.toLowerCase()}|${phone.replace(/[^\d]/g, '')}|${selectedService}|${preferredDate}|${preferredTime}`;
  if (
    (submissionId && (inFlightSubmissionIds.has(submissionId) || completedSubmissionIds.has(submissionId))) ||
    inFlightSubmissionIds.has(fingerprint) ||
    isDuplicateFingerprint(fingerprint)
  ) {
    res.status(409).json({
      error: 'This booking request is already being processed or was just submitted. Please wait or adjust a detail.',
    });
    return;
  }

  const notifyEmail = process.env.BOOKING_NOTIFY_EMAIL?.trim() || 'gizzelzilpa37@gmail.com';
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.EMAIL_FROM?.trim();

  if (!resendKey || !fromEmail || !isValidEmail(notifyEmail)) {
    res.status(503).json({
      emailSent: false,
      customerConfirmationSent: false,
      configurationRequired: true,
      error:
        'Automatic email booking notifications are currently unavailable because server email settings are not configured. Please use the WhatsApp button below to send your booking details directly.',
    });
    return;
  }

  if (submissionId) inFlightSubmissionIds.add(submissionId);
  inFlightSubmissionIds.add(fingerprint);

  const bookingRef = generateBookingReference();

  try {
    const businessHtml = `
      <div style="font-family: Georgia, serif; color: #34102d; max-width: 600px; border: 1px solid #f5bccb; padding: 24px;">
        <p style="display: inline-block; background: #fcebf0; color: #c80d62; font-family: sans-serif; font-size: 12px; font-weight: bold; letter-spacing: 1px; padding: 6px 12px; margin: 0 0 12px 0;">
          STATUS: PENDING CONFIRMATION
        </p>
        <h2 style="color: #c80d62; margin-top: 0;">GEE PALACE SPA — New Appointment Request</h2>
        <p style="font-size: 14px;"><strong>Booking Reference:</strong> ${escapeHtml(bookingRef)}</p>
        <p><strong>Customer Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Selected Service:</strong> ${escapeHtml(selectedService)}</p>
        <p><strong>Preferred Date:</strong> ${escapeHtml(preferredDate)}</p>
        <p><strong>Preferred Time:</strong> ${escapeHtml(preferredTime)}</p>
        <p><strong>Additional Notes:</strong> ${escapeHtml(notes || 'None')}</p>
        <hr style="border: 0; border-top: 1px solid #f5bccb; margin: 20px 0;" />
        <p style="font-size: 12px; color: #683b5c;">
          This appointment request is <strong>PENDING CONFIRMATION</strong> and has not yet been confirmed with the customer.
        </p>
      </div>
    `;

    const businessText = [
      'GEE PALACE SPA — NEW APPOINTMENT REQUEST',
      'STATUS: PENDING CONFIRMATION',
      `Booking Reference: ${bookingRef}`,
      '',
      `Customer Name: ${fullName}`,
      `Phone / WhatsApp: ${phone}`,
      `Email: ${email}`,
      `Selected Service: ${selectedService}`,
      `Preferred Date: ${preferredDate}`,
      `Preferred Time: ${preferredTime}`,
      `Additional Notes: ${notes || 'None'}`,
      '',
      'Note: This booking is PENDING CONFIRMATION and has not yet been confirmed with the customer.',
    ].join('\n');

    const businessResult = await sendResendEmail({
      to: notifyEmail,
      subject: `[PENDING CONFIRMATION] GEE PALACE SPA — Booking Request (${bookingRef} · ${fullName})`,
      html: businessHtml,
      text: businessText,
      replyTo: email,
    });

    if (!businessResult.ok) {
      console.error('Booking business email dispatch failed:', businessResult.error);
      res.status(502).json({
        emailSent: false,
        customerConfirmationSent: false,
        configurationRequired: false,
        error:
          'We could not deliver the email notification to GEE PALACE SPA right now. Your details are still in the form—please retry or send your booking details on WhatsApp.',
      });
      return;
    }

    const customerHtml = `
      <div style="font-family: Georgia, serif; color: #34102d; max-width: 600px; border: 1px solid #f5bccb; padding: 24px;">
        <p style="display: inline-block; background: #fcebf0; color: #c80d62; font-family: sans-serif; font-size: 12px; font-weight: bold; letter-spacing: 1px; padding: 6px 12px; margin: 0 0 12px 0;">
          PENDING CONFIRMATION
        </p>
        <h2 style="color: #c80d62; margin-top: 0;">GEE PALACE SPA — Request Received</h2>
        <p>Dear ${escapeHtml(fullName)},</p>
        <p>Thank you for submitting an appointment request to <strong>GEE PALACE SPA</strong>.</p>
        <p><strong>Important:</strong> Your booking is currently <em>PENDING CONFIRMATION</em> and is not confirmed until our team verifies availability and contacts you directly.</p>
        <p>
          <strong>Booking Reference:</strong> ${escapeHtml(bookingRef)}<br/>
          <strong>Requested Service:</strong> ${escapeHtml(selectedService)}<br/>
          <strong>Preferred Date &amp; Time:</strong> ${escapeHtml(preferredDate)} at ${escapeHtml(preferredTime)}
        </p>
      </div>
    `;

    const customerResult = await sendResendEmail({
      to: email,
      subject: `GEE PALACE SPA — Request Received (${bookingRef} · Pending Confirmation)`,
      html: customerHtml,
    });

    recordCompletedSubmission(submissionId, fingerprint);

    res.status(200).json({
      bookingRef,
      status: 'PENDING_CONFIRMATION',
      emailSent: true,
      customerConfirmationSent: customerResult.ok,
      configurationRequired: false,
      message: customerResult.ok
        ? `Your booking request (${bookingRef}) has been received and is awaiting confirmation. A request receipt was also sent to your email.`
        : `Your booking request (${bookingRef}) has been received and sent to GEE PALACE SPA, and is awaiting confirmation.`,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown booking email failure';
    console.error('Booking email dispatch error:', msg);
    res.status(502).json({
      emailSent: false,
      customerConfirmationSent: false,
      configurationRequired: false,
      error:
        'Unable to send booking notification email right now. Your details are preserved—please retry or use WhatsApp.',
    });
  } finally {
    if (submissionId) inFlightSubmissionIds.delete(submissionId);
    inFlightSubmissionIds.delete(fingerprint);
  }
});

app.post('/api/contact', async (req: Request, res: Response) => {
  const body = req.body ?? {};
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ error: 'Please provide your name.' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (message.length < 10 || message.length > 2000) {
    res.status(400).json({ error: 'Please provide a message between 10 and 2000 characters.' });
    return;
  }

  const notifyEmail = process.env.BOOKING_NOTIFY_EMAIL?.trim() || 'gizzelzilpa37@gmail.com';
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.EMAIL_FROM?.trim();

  if (!resendKey || !fromEmail || !isValidEmail(notifyEmail)) {
    res.status(503).json({
      emailSent: false,
      configurationRequired: true,
      error:
        'Server email delivery is not configured yet. Please reach GEE PALACE SPA via WhatsApp or phone in the meantime.',
    });
    return;
  }

  try {
    const result = await sendResendEmail({
      to: notifyEmail,
      subject: `GEE PALACE SPA — Contact Inquiry from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: Georgia, serif; color: #34102d; max-width: 600px;">
          <h2 style="color: #c80d62;">GEE PALACE SPA — Contact Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
        </div>
      `,
    });

    if (!result.ok) {
      console.error('Contact email dispatch failed:', result.error);
      res.status(502).json({ error: 'Failed to deliver inquiry email. Please contact us via WhatsApp.' });
      return;
    }

    res.status(200).json({
      emailSent: true,
      configurationRequired: false,
      message: 'Thank you — your message has been delivered to GEE PALACE SPA.',
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown contact email error';
    console.error('Contact email dispatch error:', msg);
    res.status(502).json({ error: 'Unable to process contact inquiry right now.' });
  }
});

// ============================================================================
// CLIENT REVIEWS PERSISTENCE (/api/reviews)
// ============================================================================
interface StoredReview {
  id: string;
  clientName: string;
  serviceVisited: string;
  rating: number;
  quote: string;
  createdAt: string;
}

const REVIEWS_DIR = path.resolve(__dirname, 'data');
const REVIEWS_FILE = path.join(REVIEWS_DIR, 'reviews.json');

function readStoredReviews(): StoredReview[] {
  try {
    if (!fs.existsSync(REVIEWS_FILE)) return [];
    const raw = fs.readFileSync(REVIEWS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredReviews(reviews: StoredReview[]): void {
  if (!fs.existsSync(REVIEWS_DIR)) {
    fs.mkdirSync(REVIEWS_DIR, { recursive: true });
  }
  fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf8');
}

app.get('/api/reviews', (_req: Request, res: Response) => {
  const reviews = readStoredReviews();
  res.status(200).json({ reviews });
});

app.post('/api/reviews', (req: Request, res: Response) => {
  const body = req.body ?? {};
  const clientName = String(body.clientName ?? '').trim();
  const serviceVisited = String(body.serviceVisited ?? '').trim();
  const quote = String(body.quote ?? '').trim();
  const rating = Number(body.rating);

  if (clientName.length < 2 || clientName.length > 80) {
    res.status(400).json({ error: 'Please enter your name (2 to 80 characters).' });
    return;
  }
  if (!serviceVisited || serviceVisited.length > 160) {
    res.status(400).json({ error: 'Please select the service you received.' });
    return;
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    res.status(400).json({ error: 'Please choose a rating between 1 and 5 stars.' });
    return;
  }
  if (quote.length < 2 || quote.length > 800) {
    res.status(400).json({ error: 'Please share a review note between 2 and 800 characters.' });
    return;
  }

  const newReview: StoredReview = {
    id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    clientName,
    serviceVisited,
    rating,
    quote,
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = readStoredReviews();
    const updated = [newReview, ...existing].slice(0, 200);
    writeStoredReviews(updated);
    res.status(201).json({ review: newReview, reviews: updated });
  } catch (err) {
    console.error('Review save error:', err);
    res.status(500).json({ error: 'Unable to save your review right now.' });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GEE PALACE SPA server listening on http://localhost:${PORT}`);
  });
}

startServer();
