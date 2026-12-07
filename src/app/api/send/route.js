import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/contactSchema';

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid input' }, { status: 400 });
  }

  // Honeypot filled in: answer as if sent, so a bot learns nothing.
  if (body?.hp_field) {
    // Logged so a real visitor caught by autofill can be noticed.
    console.warn('Contact form: honeypot filled, message not sent');
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid input' }, { status: 400 });
  }

  const { email, subject, message } = parsed.data;

  if (!process.env.TO_EMAIL) {
    console.error('TO_EMAIL environment variable is not set');
    return NextResponse.json({ ok: false, error: 'Failed to send message' }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: [process.env.TO_EMAIL],
      replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      html: `<p>From: ${escapeHtml(email)}</p><h1>${escapeHtml(subject)}</h1><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });

    if (error) {
      console.error('Resend API error:', error);
      return NextResponse.json({ ok: false, error: 'Failed to send message' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Failed to send contact email:', error);
    return NextResponse.json({ ok: false, error: 'Failed to send message' }, { status: 500 });
  }
}
