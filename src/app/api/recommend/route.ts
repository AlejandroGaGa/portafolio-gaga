import { NextResponse, type NextRequest } from 'next/server';
import { randomUUID } from 'node:crypto';
import { PROFILE } from '@/content/profile';
import { RECOMMENDATIONS } from '@/content/recommendations';
import {
  hideRecommendation,
  listRecommendations,
  saveRecommendation,
} from '@/features/recommend/recommendation-store';
import {
  RateLimiter,
  UPSTREAM_TIMEOUT_MS,
  clientIp,
  readJson,
  rejectUnsafeRequest,
} from '@/shared/security/api-guard';

/**
 * TEMPORAL: recibe recomendaciones del equipo y las envía por correo a Alejandro.
 * Para quitar la función, borra `app/api/recommend`, `app/[locale]/recomendar` y `features/recommend`.
 */
const RESEND_URL = 'https://api.resend.com/emails';
const MAX_BODY_BYTES = 6_000;
const limiter = new RateLimiter(3, 24 * 60 * 60 * 1000);
const MIN_FILL_MS = 3_000;

const field = (value: unknown, max = 80): string =>
  typeof value === 'string'
    ? value
        .replace(/[\r\n\t]+/g, ' ')
        .trim()
        .slice(0, max)
    : '';
const escape = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => `&#${String(char.charCodeAt(0))};`);
const silentOk = (): NextResponse => NextResponse.json({ ok: true });

/** Lista pública: las guardadas automáticamente más las fijas del archivo. */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const hideId = request.nextUrl.searchParams.get('hide');
  const key = request.nextUrl.searchParams.get('key');
  const adminKey = process.env.RECOMMEND_ADMIN_KEY;
  if (hideId) {
    if (!adminKey || key !== adminKey) return new NextResponse('No autorizado', { status: 401 });
    await hideRecommendation(hideId);
    return new NextResponse('Listo: la recomendación ya no se muestra en tu portafolio.', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  const stored = await listRecommendations();
  const items = [
    ...stored.map(({ name, role, relation, linkedin, rating, text }) => ({
      name,
      role,
      relation,
      linkedin,
      rating,
      text,
    })),
    ...RECOMMENDATIONS,
  ];
  return NextResponse.json(
    { items },

    { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=300' } },
  );
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const rejected = rejectUnsafeRequest(request, MAX_BODY_BYTES);
  if (rejected) return rejected;

  const body = await readJson(request, MAX_BODY_BYTES);
  const startedAt = Number(body.startedAt);
  if (
    field(body.website) !== '' ||
    !Number.isFinite(startedAt) ||
    Date.now() - startedAt < MIN_FILL_MS
  ) {
    return silentOk();
  }

  const rating = Math.round(Number(body.rating));
  const rec = {
    name: field(body.name),
    role: field(body.role),
    relation: field(body.relation),
    linkedin: field(body.linkedin, 200),
    text: typeof body.text === 'string' ? body.text.trim().slice(0, 1500) : '',
  };
  if (rec.name.length < 2 || !(rating >= 1 && rating <= 5) || rec.text.length < 10) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }
  if ((rec.text.match(/https?:\/\/|www\./gi) ?? []).length > 1) return silentOk();
  if (limiter.isLimited([`ip:${clientIp(request)}`])) {
    return NextResponse.json({ error: 'limit' }, { status: 429 });
  }

  const id = randomUUID();
  const saved = await saveRecommendation({
    id,
    at: Date.now(),
    name: rec.name,
    rating,
    text: rec.text,
    ...(rec.role && { role: rec.role }),
    ...(rec.relation && { relation: rec.relation }),
    ...(rec.linkedin && { linkedin: rec.linkedin }),
  });
  const origin = request.nextUrl.origin;
  const adminKey = process.env.RECOMMEND_ADMIN_KEY;

  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  const rows: readonly (readonly [string, string])[] = [
    ['Calificación', `${stars} (${String(rating)}/5)`],
    ['Nombre', rec.name],
    ['Puesto', rec.role || '—'],
    ['Relación', rec.relation || '—'],
    ['LinkedIn', rec.linkedin || '—'],
    ['Recomendación', rec.text],
  ];
  const html = `<h2>Nueva recomendación para tu portafolio</h2><table>${rows
    .map(
      ([l, v]) =>
        `<tr><td valign="top"><b>${l}</b></td><td style="white-space:pre-wrap">${escape(v)}</td></tr>`,
    )
    .join('')}</table>${
    saved
      ? `<p>✅ Ya se muestra en tu portafolio.${
          adminKey
            ? ` <a href="${origin}/api/recommend?hide=${id}&key=${encodeURIComponent(adminKey)}">Ocultarla</a>`
            : ''
        }</p>`
      : '<p>⚠️ No se pudo guardar automáticamente (revisa la conexión con Upstash).</p>'
  }`;

  const apiKey = process.env.RESEND_API_KEY;
  const response = !apiKey
    ? null
    : await fetch(RESEND_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        // eslint-disable-next-line @typescript-eslint/naming-convention -- cabecera HTTP estándar
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? 'Portafolio <onboarding@resend.dev>',
          to: [process.env.CONTACT_TO_EMAIL ?? PROFILE.es.email],
          subject: `Recomendación ${stars}: ${rec.name}`,
          html,
        }),
      }).catch(() => null);
  return saved || response?.ok
    ? silentOk()
    : NextResponse.json({ error: 'upstream' }, { status: 502 });
}
