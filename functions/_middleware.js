// Simple shared-password gate for the whole Codex (Jordan, Dec 13: one easy code anyone can be told).
// Change the code with a CODEX_PASSWORD environment variable in the Pages project; it falls back to 666.
// A correct code sets a cookie for 30 days. Runs on every request, previews included.

const COOKIE = 'mv_gate';

async function token(code) {
  const data = new TextEncoder().encode('megavan-codex:' + code);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function page(wrong) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>Signal locked</title><link rel="icon" href="/favicon.svg">
<style>
html,body{margin:0;height:100%;background:#0d1013;color:#d9d4cb;font:16px/1.6 ui-monospace,Menlo,Consolas,monospace}
main{min-height:100%;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}
form{width:100%;max-width:340px;text-align:center}
.mark{display:inline-block;background:#d6a24a;color:#0d1013;font-weight:700;padding:2px 8px;border-radius:2px;letter-spacing:.05em}
h1{font-size:15px;letter-spacing:.3em;text-transform:uppercase;color:#ece6da;margin:22px 0 6px;font-weight:600}
p{color:#8b9298;font-size:13px;margin:0 0 22px}
input{width:100%;box-sizing:border-box;background:#141a1f;color:#ece6da;border:1px solid #26303a;border-radius:3px;padding:12px;font:inherit;font-size:20px;letter-spacing:.4em;text-align:center}
input:focus{outline:1px solid #8a6a33;border-color:#8a6a33}
button{margin-top:12px;width:100%;background:#d6a24a;color:#0d1013;border:0;border-radius:3px;padding:11px;font:inherit;font-weight:700;letter-spacing:.2em;cursor:pointer}
.err{color:#c46a5a;margin-top:14px;font-size:13px}
</style></head><body><main><form method="post">
<span class="mark">MV</span><h1>Signal locked</h1><p>Enter the code to tune in.</p>
<input name="code" type="password" inputmode="numeric" autocomplete="current-password" autofocus aria-label="Code">
<button type="submit">TUNE IN</button>${wrong ? '<div class="err" role="alert">Static. Try again.</div>' : ''}
</form></main></body></html>`;
}

export async function onRequest(ctx) {
  const { request, env, next } = ctx;
  const code = env.CODEX_PASSWORD || '666';
  const good = await token(code);
  const cookies = request.headers.get('Cookie') || '';
  if (cookies.split(/;\s*/).includes(`${COOKIE}=${good}`)) return next();

  if (request.method === 'POST') {
    const form = await request.formData().catch(() => null);
    if (form && String(form.get('code') || '').trim() === code) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: new URL(request.url).pathname,
          'Set-Cookie': `${COOKIE}=${good}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }
    return new Response(page(true), { status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  return new Response(page(false), { status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
