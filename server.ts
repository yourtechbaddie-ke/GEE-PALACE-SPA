import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '100kb' }));

// Bounded in-memory deduplication to prevent rapid duplicate submissions
const recentSubmissionIds = new Set<string>();
function trackSubmission(id: string): boolean {
  if (!id) return true;
  if (recentSubmissionIds.has(id)) return false;
  recentSubmissionIds.add(id);
  if (recentSubmissionIds.size > 500) {
    const oldest = recentSubmissionIds.values().next().value;
    if (oldest) recentSubmissionIds.delete(oldest);
  }
  return true;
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
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

async function sendResendEmail(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();

  if (!apiKey || !from) {
    return { ok: false, error: 'Missing RESEND_API_KEY or EMAIL_FROM.' };
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [params.to],
      subject: params.subject,
      html: params.html,
      ...(params.replyTo ? { reply_to: params.replyTo } : {}),
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    return { ok: false, error: `Email provider error (${response.status}): ${errText}` };
  }

  return { ok: true };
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
    res.status(400).json({ error: 'Please provide a valid full name.' });
    return;
  }
  if (!isValidPhone(phone)) {
    res.status(400).json({ error: 'Please provide a valid phone or WhatsApp number.' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (!selectedService || selectedService.length > 200) {
    res.status(400).json({ error: 'Please select a service.' });
    return;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    res.status(400).json({ error: 'Please provide a valid preferred date.' });
    return;
  }
  const todayIso = new Date().toISOString().slice(0, 10);
  if (preferredDate < todayIso) {
    res.status(400).json({ error: 'Preferred appointment date cannot be in the past.' });
    return;
  }
  if (!preferredTime || preferredTime.length > 40) {
    res.status(400).json({ error: 'Please select a preferred appointment time.' });
    return;
  }
  if (!trackSubmission(submissionId)) {
    res.status(409).json({ error: 'Duplicate submission detected. Please wait or adjust your booking details.' });
    return;
  }

  const notifyEmail = process.env.BOOKING_NOTIFY_EMAIL?.trim() || 'gizzelzilpa37@gmail.com';
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.EMAIL_FROM?.trim();

  if (!resendKey || !fromEmail) {
    res.status(200).json({
      emailSent: false,
      customerConfirmationSent: false,
      configurationRequired: true,
      message:
        'Appointment request validated. Live email notifications to gizzelzilpa37@gmail.com are awaiting server mail configuration (RESEND_API_KEY, EMAIL_FROM). Please send your prepared request via WhatsApp below.',
    });
    return;
  }

  try {
    const businessHtml = `
      <div style="font-family: Georgia, serif; color: #34102d; max-width: 600px;">
        <h2 style="color: #c80d62;">GEE PALACE SPA — New Appointment Request</h2>
        <p><strong>Customer name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Phone number:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Selected service:</strong> ${escapeHtml(selectedService)}</p>
        <p><strong>Preferred date:</strong> ${escapeHtml(preferredDate)}</p>
        <p><strong>Preferred time:</strong> ${escapeHtml(preferredTime)}</p>
        <p><strong>Additional requests:</strong> ${escapeHtml(notes || 'None')}</p>
        <hr style="border: 0; border-top: 1px solid #f5bccb; margin: 20px 0;" />
        <p style="font-size: 12px; color: #683b5c;">This request has not yet been confirmed with the customer.</p>
      </div>
    `;

    const businessResult = await sendResendEmail({
      to: notifyEmail,
      subject: `GEE PALACE SPA — Appointment Request (${fullName})`,
      html: businessHtml,
      replyTo: email,
    });

    if (!businessResult.ok) {
      res.status(502).json({
        error: 'We could not deliver the notification email right now. You can still send your request directly via WhatsApp.',
      });
      return;
    }

    const customerHtml = `
      <div style="font-family: Georgia, serif; color: #34102d; max-width: 600px;">
        <h2 style="color: #c80d62;">GEE PALACE SPA — Request Received</h2>
        <p>Dear ${escapeHtml(fullName)},</p>
        <p>Thank you for submitting an appointment request to <strong>GEE PALACE SPA</strong>.</p>
        <p><strong>Important:</strong> Your appointment is <em>not yet confirmed</em> until our team verifies availability and follows up with you.</p>
        <p><strong>Requested Service:</strong> ${escapeHtml(selectedService)}<br/>
        <strong>Preferred Date &amp; Time:</strong> ${escapeHtml(preferredDate)} at ${escapeHtml(preferredTime)}</p>
      </div>
    `;

    const customerResult = await sendResendEmail({
      to: email,
      subject: 'GEE PALACE SPA — Your Appointment Request Was Received',
      html: customerHtml,
    });

    res.status(200).json({
      emailSent: true,
      customerConfirmationSent: customerResult.ok,
      configurationRequired: false,
      message: customerResult.ok
        ? 'Notification email sent to GEE PALACE SPA and a request receipt was emailed to you.'
        : 'Notification email sent to GEE PALACE SPA.',
    });
  } catch (err) {
    console.error('Booking email dispatch error:', err);
    res.status(502).json({ error: 'Unable to send booking notification email at this moment.' });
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

  if (!resendKey || !fromEmail) {
    res.status(200).json({
      emailSent: false,
      configurationRequired: true,
      message:
        'Your inquiry has been validated. Server email delivery to gizzelzilpa37@gmail.com awaits RESEND_API_KEY and EMAIL_FROM configuration—please reach us via WhatsApp in the meantime.',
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
      res.status(502).json({ error: 'Failed to deliver inquiry email. Please contact us via WhatsApp.' });
      return;
    }

    res.status(200).json({
      emailSent: true,
      configurationRequired: false,
      message: 'Thank you — your message has been delivered to GEE PALACE SPA.',
    });
  } catch (err) {
    console.error('Contact email dispatch error:', err);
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
  if (quote.length < 10 || quote.length > 800) {
    res.status(400).json({ error: 'Please share a review between 10 and 800 characters.' });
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
