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
};

const SCRAPER_UA_RE = /httrack|webcopier|sitesucker|offline explorer|teleport pro|webzip/i;

function withSecurityHeaders(res: Response): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    headers.set(k, v);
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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const ua = request.headers.get('user-agent') || '';
    if (SCRAPER_UA_RE.test(ua)) {
      return new Response('Forbidden', { status: 403, headers: SECURITY_HEADERS });
    }

    const url = new URL(request.url);

    if (url.pathname === '/api/contact' && request.method === 'POST') {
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

      const fullName = (data.fullName || '').trim();
      const email = (data.email || '').trim();
      const serviceCategory = (data.serviceCategory || 'Not Sure Yet / Other').trim();
      const description = (data.description || '').trim();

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
          phone: (data.phone || '').trim() || 'Not provided',
          organization: (data.organization || '').trim() || 'Not provided',
          budget: (data.budget || '').trim() || 'Not sure yet',
          timeline: (data.timeline || '').trim() || 'Not specified',
          referenceUrl: (data.referenceUrl || '').trim() || 'None',
        },
      });
    }

    const assetRes = await env.ASSETS.fetch(request);
    return withSecurityHeaders(assetRes);
  },
};
