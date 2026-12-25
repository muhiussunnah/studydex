import crypto from 'node:crypto';

/**
 * Just the Google APIs the admin uses, called over plain HTTPS with a
 * service-account token. Same call shape as the `googleapis` package, without
 * pulling its 190 MB into the install and build. Server-only.
 */
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

const b64url = (input) => Buffer.from(input).toString('base64url');

class ServiceAccount {
  constructor({ email, key, scopes }) {
    this.email = email;
    this.key = key;
    this.scopes = Array.isArray(scopes) ? scopes : [scopes];
    this.cached = null;
    this.expires = 0;
  }

  async token() {
    if (this.cached && Date.now() < this.expires - 60000) return this.cached;
    const now = Math.floor(Date.now() / 1000);
    const claims = { iss: this.email, scope: this.scopes.join(' '), aud: TOKEN_URL, iat: now, exp: now + 3600 };
    const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify(claims))}`;
    const signature = crypto.createSign('RSA-SHA256').update(unsigned).sign(this.key, 'base64url');
    const res = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion: `${unsigned}.${signature}`,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(20000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) throw new GoogleApiError(data.error_description || data.error || 'Could not get a Google token', res.status, data);
    this.cached = data.access_token;
    this.expires = Date.now() + (Number(data.expires_in) || 3600) * 1000;
    return this.cached;
  }
}

class GoogleApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.code = status;
    this.status = status;
    this.response = { status, data };
  }
}

async function call(auth, method, url, body, opts = {}) {
  const token = await auth.token();
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store',
    signal: AbortSignal.timeout(opts.timeout || 30000),
  });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }
  if (!res.ok) throw new GoogleApiError(data?.error?.message || `Google API error (${res.status})`, res.status, data);
  return { data, status: res.status };
}

const SC = 'https://searchconsole.googleapis.com';
const site = (siteUrl) => encodeURIComponent(siteUrl);

export const google = {
  auth: {
    GoogleAuth: class extends ServiceAccount {
      constructor({ credentials, scopes }) {
        super({ email: credentials.client_email, key: credentials.private_key, scopes });
      }
    },
    JWT: class extends ServiceAccount {},
  },
  analyticsdata: ({ auth }) => ({
    properties: {
      runReport: ({ property, requestBody }, opts) =>
        call(auth, 'POST', `https://analyticsdata.googleapis.com/v1beta/${property}:runReport`, requestBody, opts),
    },
  }),
  searchconsole: ({ auth }) => ({
    searchanalytics: {
      query: ({ siteUrl, requestBody }, opts) =>
        call(auth, 'POST', `${SC}/webmasters/v3/sites/${site(siteUrl)}/searchAnalytics/query`, requestBody, opts),
    },
    urlInspection: {
      index: {
        inspect: ({ requestBody }, opts) => call(auth, 'POST', `${SC}/v1/urlInspection/index:inspect`, requestBody, opts),
      },
    },
    sitemaps: {
      submit: ({ siteUrl, feedpath }, opts) =>
        call(auth, 'PUT', `${SC}/webmasters/v3/sites/${site(siteUrl)}/sitemaps/${encodeURIComponent(feedpath)}`, undefined, opts),
    },
  }),
  indexing: ({ auth }) => ({
    urlNotifications: {
      publish: ({ requestBody }, opts) =>
        call(auth, 'POST', 'https://indexing.googleapis.com/v3/urlNotifications:publish', requestBody, opts),
    },
  }),
};
