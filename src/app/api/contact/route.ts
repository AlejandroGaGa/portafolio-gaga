import { NextResponse, type NextRequest } from 'next/server';
import { PROFILE } from '@/content/profile';
import {
  RateLimiter,
  UPSTREAM_TIMEOUT_MS,
  clientIp,
  readJson,
  rejectUnsafeRequest,
} from '@/shared/security/api-guard';

/** API de correo de Resend. */
const RESEND_URL = 'https://api.resend.com/emails';
const MAX_BODY_BYTES = 4_000;
/** Máximo de solicitudes por persona (misma conexión o mismo correo) al día. */
const limiter = new RateLimiter(2, 24 * 60 * 60 * 1000);
/** Una persona tarda al menos esto en llenar el formulario; un bot, no. */
const MIN_FILL_MS = 3_000;
const MAX_LINKS = 1;
const EMAIL_PATTERN = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

/** Texto limpio: sin saltos de línea en campos cortos (evita inyección de cabeceras). */
const field = (value: unknown, max = 160): string =>
  typeof value === 'string'
    ? value
        .replace(/[\r\n\t]+/g, ' ')
        .trim()
        .slice(0, max)
    : '';

const paragraph = (value: unknown, max = 1000): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const escape = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => `&#${String(char.charCodeAt(0))};`);

const countLinks = (value: string): number => (value.match(/https?:\/\/|www\./gi) ?? []).length;

/** Responde "ok" a los bots para que no sepan que fueron filtrados. */
const silentOk = (): NextResponse => NextResponse.json({ ok: true });

/**
 * Recibe una solicitud de llamada y la envía por correo a Alejandro.
 *
 * @remarks
 * Los datos no se guardan: solo viajan cifrados (HTTPS) en el correo. No se registran en logs.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const rejected = rejectUnsafeRequest(request, MAX_BODY_BYTES);
  if (rejected) return rejected;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'unavailable' }, { status: 503 });

  const body = await readJson(request, MAX_BODY_BYTES);
  const startedAt = Number(body.startedAt);
  const isBot =
    field(body.website) !== '' ||
    !Number.isFinite(startedAt) ||
    Date.now() - startedAt < MIN_FILL_MS;
  if (isBot) return silentOk();

  const lead = {
    name: field(body.name, 80),
    company: field(body.company, 80),
    email: field(body.email, 160).toLowerCase(),
    phone: field(body.phone, 30).replace(/[^\d+()\s-]/g, ''),
    time: field(body.time, 60),
    message: paragraph(body.message),
  };
  const isValid = lead.name.length >= 2 && EMAIL_PATTERN.test(lead.email) && body.consent === 'on';
  if (!isValid) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  if (countLinks(`${lead.name} ${lead.company} ${lead.message}`) > MAX_LINKS) return silentOk();

  if (limiter.isLimited([`ip:${clientIp(request)}`, `mail:${lead.email}`])) {
    return NextResponse.json({ error: 'limit' }, { status: 429 });
  }

  const rows: readonly (readonly [string, string])[] = [
    ['Nombre', lead.name],
    ['Empresa', lead.company || '—'],
    ['Correo', lead.email],
    ['Teléfono', lead.phone || '—'],
    ['Horario preferido', lead.time || '—'],
    ['Mensaje', lead.message || '—'],
  ];
  const html = `<h2>Nueva solicitud de llamada desde tu portafolio</h2><table>${rows
    .map(
      ([label, value]) =>
        `<tr><td><b>${label}</b></td><td style="white-space:pre-wrap">${escape(value)}</td></tr>`,
    )
    .join(
      '',
    )}</table><p style="color:#777">La persona aceptó compartir estos datos solo para que la contactes.</p>`;

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    // eslint-disable-next-line @typescript-eslint/naming-convention -- cabecera HTTP estándar
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portafolio <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO_EMAIL ?? PROFILE.es.email],
      // eslint-disable-next-line @typescript-eslint/naming-convention -- campo de la API de Resend
      reply_to: lead.email,
      subject: `Solicitud de llamada: ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
      html,
    }),
  }).catch(() => null);

  return response?.ok ? silentOk() : NextResponse.json({ error: 'upstream' }, { status: 502 });
}
