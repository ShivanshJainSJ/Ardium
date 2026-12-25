export interface Env {
  ASSETS: Fetcher;
}

interface ContactPayload {
  fullName?: string;
  email?: string;
  serviceCategory?: string;
  description?: string;
  phone?: string;
  organization?: string;
  budget?: string;
  timeline?: string;
  referenceUrl?: string;
  botcheck?: string;
}

const SECURITY_HEADERS: Record<string, string> = {
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

const SCRAPER_UA_RE = /httrack|webcopier|sitesucker|offline explorer|teleport pro|webzip/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 32_768;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) rateBuckets.delete(key);
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

function withAssetHeaders(res: Response, pathname: string): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    headers.set(k, v);
  }
  const contentType = headers.get('content-type') || '';
  if (pathname.startsWith('/assets/')) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (contentType.includes('text/html') || pathname === '/' || pathname === '/index.html') {
    headers.set('Cache-Control', 'no-cache, must-revalidate');
  }
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const ua = request.headers.get('user-agent') || '';
    if (SCRAPER_UA_RE.test(ua)) {
      return new Response('Forbidden', { status: 403, headers: SECURITY_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({
        ok: true,
        service: 'ardium-worker',
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      const clientIp =
        request.headers.get('cf-connecting-ip') ||
        request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
        'unknown';

      if (isRateLimited(clientIp)) {
        return jsonResponse(
          { ok: false, message: 'Too many inquiries sent. Please wait a minute and try again.' },
          429
        );
      }

      const contentLength = Number(request.headers.get('content-length') || '0');
      if (contentLength > MAX_BODY_BYTES) {
        return jsonResponse({ ok: false, message: 'Request payload is too large.' }, 413);
      }

      let data: ContactPayload;
      try {
        data = (await request.json()) as ContactPayload;
      } catch {
        return jsonResponse({ ok: false, message: 'Invalid request body.' }, 400);
      }

      // Honeypot spam protection
      if (data.botcheck && data.botcheck.trim().length > 0) {
        return jsonResponse({ ok: false, message: 'Spam check failed.' }, 400);
      }

      const fullName = (data.fullName || '').trim().slice(0, 120);
      const email = (data.email || '').trim().slice(0, 254);
      const serviceCategory = (data.serviceCategory || 'Not Sure Yet / Other').trim().slice(0, 120);
      const description = (data.description || '').trim().slice(0, 5000);

      if (!fullName || fullName.length < 2) {
        return jsonResponse({ ok: false, message: 'Please enter your full name.' }, 400);
      }

      if (!EMAIL_RE.test(email)) {
        return jsonResponse({ ok: false, message: 'Please enter a valid email address.' }, 400);
      }

      if (!description || description.length < 10) {
        return jsonResponse(
          { ok: false, message: 'Please provide a brief description (at least 10 characters).' },
          400
        );
      }

      const submittedAt = new Date().toISOString();

      return jsonResponse({
        ok: true,
        submittedAt,
        category: serviceCategory,
        sanitized: {
          fullName,
          email,
          serviceCategory,
          description,
          phone: (data.phone || '').trim().slice(0, 40) || 'Not provided',
          organization: (data.organization || '').trim().slice(0, 160) || 'Not provided',
          budget: (data.budget || '').trim().slice(0, 80) || 'Not sure yet',
          timeline: (data.timeline || '').trim().slice(0, 120) || 'Not specified',
          referenceUrl: (data.referenceUrl || '').trim().slice(0, 500) || 'None',
        },
      });
    }

    const assetRes = await env.ASSETS.fetch(request);
    return withAssetHeaders(assetRes, url.pathname);
  },
};
