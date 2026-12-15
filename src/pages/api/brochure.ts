import type { APIRoute } from 'astro';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Readable } from 'node:stream';
import { parsePhoneNumberFromString } from 'libphonenumber-js/max';

export const prerender = false;

const pdfPath = resolve('private/brochures/ultrafix-brochure.pdf');
const responseHeaders = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

async function readFields(request: Request): Promise<Record<string, unknown>> {
  if (!request.body || request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    throw new Error('Expected JSON form data');
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let json = '';
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2048) {
        await reader.cancel();
        throw new Error('Form body exceeds limit');
      }
      json += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
  const fields = JSON.parse(json + decoder.decode());
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)) throw new Error('Invalid form data');
  return fields;
}

function formError(status: number, message: string, field?: 'name' | 'phone' | 'marketingConsent') {
  return Response.json({ message, field }, { status, headers: responseHeaders });
}

export const POST: APIRoute = async ({ request }) => {
  let fields: Record<string, unknown>;
  try {
    fields = await readFields(request);
  } catch {
    return formError(400, 'Please submit the brochure form again.');
  }

  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  if (!/\p{L}/u.test(name) || name.length > 120 || /[\p{Cc}]/u.test(name)) {
    return formError(422, 'Enter your name.', 'name');
  }

  const phone = typeof fields.phone === 'string' ? fields.phone.trim() : '';
  const parsed = phone.length <= 40 ? parsePhoneNumberFromString(phone, { defaultCountry: 'IN', extract: false }) : undefined;
  const digits = parsed?.nationalNumber;
  if (!parsed?.isValid() || parsed.ext || (digits && /^(\d)\1+$/.test(digits))) {
    return formError(422, 'Enter a valid phone number. Include the country code for numbers outside India.', 'phone');
  }

  if (fields.marketingConsent !== true) {
    return formError(422, 'Please check the consent box to download the brochure.', 'marketingConsent');
  }

  try {
    const { size } = await stat(pdfPath);
    const stream = Readable.toWeb(createReadStream(pdfPath)) as ReadableStream<Uint8Array>;
    return new Response(stream, {
      headers: {
        ...responseHeaders,
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="UltraFix - Brochure.pdf"',
        'Content-Length': String(size),
      },
    });
  } catch {
    return formError(503, 'The brochure is temporarily unavailable. Please try again.');
  }
};

export const ALL: APIRoute = () => new Response(null, {
  status: 405,
  headers: { ...responseHeaders, Allow: 'POST' },
});
