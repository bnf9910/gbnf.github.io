import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getResend, RESEND_FROM, RESEND_TO } from '@/lib/resend';
import ContactNotification from '@/emails/ContactNotification';
import ContactAutoReply from '@/emails/ContactAutoReply';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const ContactSchema = z.object({
  name: z.string().trim().min(1).max(80),
  company: z.string().trim().max(120).optional().default(''),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(''),
  topic: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(1).max(4000),
  locale: z.literal('en').catch('en'),
  // Honeypot. Real visitors leave it empty.
  website: z.string().optional(),
});

type Lead = Omit<z.infer<typeof ContactSchema>, 'website'>;
type Outcome = 'ok' | 'not_configured' | 'failed';

/* --------------------------------------------------------------------------
   In-memory rate limit: 5 messages per hour per IP. Each serverless instance
   keeps its own count, so this slows abuse down rather than stopping it.
   -------------------------------------------------------------------------- */
const hits = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function allowed(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= LIMIT) return false;
  entry.count++;
  return true;
}

/* --------------------------------------------------------------------------
   1. Store the lead in Supabase (table "leads"), when configured.
      The message is then kept even if email delivery fails.
   -------------------------------------------------------------------------- */
async function storeLead(lead: Lead): Promise<Outcome> {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return 'not_configured';

  try {
    const res = await fetch(`${url}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(lead),
    });
    if (!res.ok) {
      console.error('[contact] supabase insert failed:', res.status, await res.text());
      return 'failed';
    }
    return 'ok';
  } catch (error) {
    console.error('[contact] supabase insert error:', error);
    return 'failed';
  }
}

/* --------------------------------------------------------------------------
   2. Email the team through Resend, when configured, then send the visitor
      an acknowledgement. The acknowledgement is best-effort.
   -------------------------------------------------------------------------- */
async function emailLead(lead: Lead): Promise<Outcome> {
  if (!process.env.RESEND_API_KEY) return 'not_configured';

  try {
    const resend = getResend();
    const sent = await resend.emails.send({
      from: `BnF Website <${RESEND_FROM}>`,
      to: RESEND_TO,
      replyTo: lead.email,
      subject: `[B&F Inquiry] ${lead.company || lead.name} — ${lead.topic || 'General'}`,
      react: ContactNotification({
        company: lead.company || '-',
        name: lead.name,
        position: '',
        phone: lead.phone || '-',
        email: lead.email,
        services: lead.topic ? [lead.topic] : [],
        message: lead.message,
        locale: lead.locale,
      }),
    });
    if (sent.error) {
      console.error('[contact] resend rejected the notification:', sent.error);
      return 'failed';
    }
  } catch (error) {
    console.error('[contact] resend error:', error);
    return 'failed';
  }

  try {
    await getResend().emails.send({
      from: `BnF <${RESEND_FROM}>`,
      to: lead.email,
      subject: '[B&F] We received your inquiry',
      react: ContactAutoReply({ name: lead.name, locale: lead.locale }),
    });
  } catch (error) {
    console.warn('[contact] acknowledgement email failed:', error);
  }

  return 'ok';
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  if (!allowed(ip)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  const parsed = ContactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((issue) => String(issue.path[0] ?? '')))];
    return NextResponse.json({ error: 'invalid', fields }, { status: 400 });
  }

  const { website, ...lead } = parsed.data;

  // A filled honeypot gets the same answer as a real message, and nothing is sent.
  if (website) {
    console.warn('[contact] honeypot triggered from', ip);
    return NextResponse.json({ ok: true });
  }

  const [storage, email] = await Promise.all([storeLead(lead), emailLead(lead)]);

  // The message has reached the team if either channel took it.
  if (storage === 'ok' || email === 'ok') {
    return NextResponse.json({ ok: true });
  }

  console.error('[contact] message not delivered.', { storage, email });
  return NextResponse.json({ error: 'not_delivered', storage, email }, { status: 502 });
}

/* --------------------------------------------------------------------------
   Diagnostics (temporary). GET /api/contact reports whether each delivery
   channel is set up, without revealing any key. GET /api/contact?test=1 also
   sends one test email to the team address and returns the mail provider's
   answer. Remove once messages are arriving.
   -------------------------------------------------------------------------- */
function redact(text: string): string {
  return text.replace(/[^\s<>"']+@[^\s<>"']+/g, '[email]').slice(0, 300);
}

export async function GET(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const report: Record<string, unknown> = {
    storage:
      process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? 'configured' : 'not_configured',
    emailKey: process.env.RESEND_API_KEY ? 'present' : 'missing',
    sendingFrom: RESEND_FROM.split('@')[1],
  };

  if (!process.env.RESEND_API_KEY) {
    report.problem = 'RESEND_API_KEY is not set for this deployment.';
    return NextResponse.json(report, { headers: { 'Cache-Control': 'no-store' } });
  }

  // Is the sending domain verified? (A send-only key cannot read this.)
  try {
    const { data, error } = await getResend().domains.list();
    if (error) {
      report.domainCheck = { readable: false, reason: error.name, message: redact(error.message) };
    } else {
      const domain = RESEND_FROM.split('@')[1];
      const list = (data?.data ?? []) as Array<{ name: string; status: string }>;
      const match = list.find((d) => d.name === domain);
      report.domainCheck = {
        readable: true,
        domainsOnAccount: list.length,
        [domain]: match ? match.status : 'not_added',
      };
    }
  } catch (error) {
    report.domainCheck = { readable: false, reason: 'request_failed', message: redact(String(error)) };
  }

  if (req.nextUrl.searchParams.get('test') === '1') {
    if (!allowed(ip)) {
      report.testSend = { sent: false, reason: 'rate_limited' };
    } else {
      try {
        const sent = await getResend().emails.send({
          from: `BnF Website <${RESEND_FROM}>`,
          to: RESEND_TO,
          subject: '[B&F] Contact form test',
          text: 'This is a test message from the website contact form diagnostics.',
        });
        report.testSend = sent.error
          ? { sent: false, reason: sent.error.name, message: redact(sent.error.message) }
          : { sent: true };
      } catch (error) {
        report.testSend = { sent: false, reason: 'request_failed', message: redact(String(error)) };
      }
    }
  }

  return NextResponse.json(report, { headers: { 'Cache-Control': 'no-store' } });
}
