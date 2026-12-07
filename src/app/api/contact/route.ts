import { NextResponse, type NextRequest } from 'next/server';
import { PROFILE } from '@/content/profile';

/** API de correo de Resend (plan gratuito: 3,000 correos al mes). */
const RESEND_URL = 'https://api.resend.com/emails';
const DAY_MS = 24 * 60 * 60 * 1000;
/** Máximo de solicitudes por persona (misma conexión o mismo correo) al día. */
const MAX_PER_PERSON = 2;

const recent = new Map<string, number[]>();

function hitsFor(key: string, now: number): number[] {
  return (recent.get(key) ?? []).filter((time) => now - time < DAY_MS);
}

/** Cuenta por IP y por correo: basta que cualquiera llegue al límite para bloquear. */
function isLimited(keys: readonly string[]): boolean {
  const now = Date.now();
  if (keys.some((key) => hitsFor(key, now).length >= MAX_PER_PERSON)) return true;
  for (const key of keys) recent.set(key, [...hitsFor(key, now), now]);
  return false;
}

const text = (value: unknown, max = 160): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const escape = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => `&#${String(char.charCodeAt(0))};`);

/**
 * Recibe una solicitud de llamada y la envía por correo a Alejandro.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'unavailable' }, { status: 503 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  if (text(body.website)) return NextResponse.json({ ok: true });

  const lead = {
    name: text(body.name),
    company: text(body.company),
    email: text(body.email),
    phone: text(body.phone, 40),
    time: text(body.time, 60),
    message: text(body.message, 1000),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (isLimited([`ip:${ip}`, `mail:${lead.email.toLowerCase()}`]))
    return NextResponse.json({ error: 'limit' }, { status: 429 });

  const rows: readonly (readonly [string, string])[] = [
    ['Nombre', lead.name],
    ['Empresa', lead.company || '—'],
    ['Correo', lead.email],
    ['Teléfono', lead.phone || '—'],
    ['Horario preferido', lead.time || '—'],
    ['Mensaje', lead.message || '—'],
  ];
  const html = `<h2>Nueva solicitud de llamada desde tu portafolio</h2><table>${rows
    .map(([label, value]) => `<tr><td><b>${label}</b></td><td>${escape(value)}</td></tr>`)
    .join('')}</table>`;

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    // eslint-disable-next-line @typescript-eslint/naming-convention -- cabecera HTTP estándar
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portafolio <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL ?? PROFILE.es.email],
      // eslint-disable-next-line @typescript-eslint/naming-convention -- campo de la API de Resend
      reply_to: lead.email,
      subject: `📞 ${lead.name}${lead.company ? ` (${lead.company})` : ''} quiere agendar una llamada`,
      html,
    }),
  }).catch(() => null);

  return response?.ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: 'upstream' }, { status: 502 });
}
