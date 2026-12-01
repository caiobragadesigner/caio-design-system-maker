// Vercel Routing Middleware: keeps the preview behind a password until launch.
// To open the site publicly, follow "Portão da prévia" in docs/HANDOFF.md.
declare const process: { env: Record<string, string | undefined> };

const COOKIE = 'site_preview';
const MAX_AGE = 60 * 60 * 24 * 14;
const LOGIN = '/acesso/';

export const config = {
  // Only what the login screen needs stays public.
  // Logo files are public (the original is on the legacy site) and show on the login screen.
  matcher: ['/((?!_astro/|images/logo-|favicon).*)'],
};

async function tokenFor(password: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode('site-preview-v1'));
  return [...new Uint8Array(signature)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

const safeNext = (value: string | null) => (value && /^\/(?![/\\])/.test(value) && !value.startsWith(LOGIN) ? value : '/');

function redirect(location: string, cookie?: string) {
  const headers = new Headers({ Location: location, 'Cache-Control': 'no-store' });
  if (cookie) headers.set('Set-Cookie', cookie);
  return new Response(null, { status: 303, headers });
}

export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const onLogin = url.pathname === LOGIN || url.pathname === '/acesso';
  const password = process.env.PREVIEW_PASSWORD;
  // Without a configured password nobody gets in: the gate fails closed.
  const expected = password ? await tokenFor(password) : undefined;

  if (onLogin && request.method === 'POST') {
    const form = await request.formData();
    const next = safeNext(String(form.get('next') ?? ''));
    const attempt = String(form.get('password') ?? '');
    if (expected && attempt && (await tokenFor(attempt)) === expected) {
      return redirect(next, `${COOKIE}=${expected}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`);
    }
    return redirect(`${LOGIN}?erro=1&next=${encodeURIComponent(next)}`);
  }

  const cookies = request.headers.get('cookie') ?? '';
  const signedIn = Boolean(expected) && cookies.split(/;\s*/).includes(`${COOKIE}=${expected}`);
  if (onLogin) return signedIn ? redirect(safeNext(url.searchParams.get('next'))) : new Response(null, { headers: { 'x-middleware-next': '1' } });
  if (signedIn) return new Response(null, { headers: { 'x-middleware-next': '1' } });
  return redirect(`${LOGIN}?next=${encodeURIComponent(url.pathname + url.search)}`);
}
