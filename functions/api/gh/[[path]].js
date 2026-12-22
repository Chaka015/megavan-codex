// Saves from the Codex without anyone needing a GitHub account (Jordan, Dec 21: editing must be
// "as easy as possible for those who are allowed").
//
// The browser sends its edit code in X-Codex-Editor. This function checks it against
// CODEX_EDITORS and forwards the request to the megavan-codex repo with the one shared key,
// CODEX_GH_TOKEN, so the key never reaches a browser. Commits are signed with the editor's name.
//
// Cloudflare Pages > megavan-codex > Settings > Variables and secrets (both as Secrets):
//   CODEX_GH_TOKEN  a fine-grained GitHub token for Chaka015/megavan-codex: Contents read and write,
//                   Issues read and write (comments), Metadata read.
//   CODEX_EDITORS   who may edit, as Name=code pairs separated by commas: "Jordan=amber-77, Tony=otter-12".
// The site gate (_middleware.js) still runs first, so only people past the site code can reach this.

const REPO = 'Chaka015/megavan-codex';
const ALLOWED = /^(contents\/|commits(\/|\?|$)|issues(\/|\?|$)|git\/)/;

function editors(env) {
  const out = new Map();
  for (const pair of String(env.CODEX_EDITORS || '').split(',')) {
    const i = pair.indexOf('=');
    if (i < 1) continue;
    const name = pair.slice(0, i).trim(), code = pair.slice(i + 1).trim();
    if (name && code) out.set(code, name);
  }
  return out;
}

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequest({ request, env, params }) {
  if (!env.CODEX_GH_TOKEN) return json(503, { message: 'Editing is not set up yet: CODEX_GH_TOKEN is missing in Cloudflare.' });
  const name = editors(env).get((request.headers.get('X-Codex-Editor') || '').trim());
  if (!name) return json(401, { message: 'Unknown edit code' });

  const url = new URL(request.url);
  const path = [].concat(params.path || []).join('/');
  if (path === 'whoami') return json(200, { name });
  if (!ALLOWED.test(path) || /(^|\/)\.\.?(\/|$)|%2e|\\/i.test(path)) return json(403, { message: 'Not an allowed path' });
  if (!['GET', 'PUT', 'POST'].includes(request.method)) return json(405, { message: 'Method not allowed' });

  let body;
  if (request.method !== 'GET') {
    const data = await request.json().catch(() => null);
    if (!data) return json(400, { message: 'Bad request body' });
    const who = { name, email: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}@codex.yachtmoneygames.com` };
    if (path.startsWith('contents/') && request.method === 'PUT') {
      data.author = who; data.committer = who;
      if (data.message && !data.message.includes(`(${name})`)) data.message += ` (${name})`;
      if (data.branch && data.branch !== 'main') return json(403, { message: 'Only main' });
    }
    if (path.startsWith('issues') && typeof data.body === 'string') data.body = `**${name}:** ${data.body}`;
    body = JSON.stringify(data);
  }

  const r = await fetch(`https://api.github.com/repos/${REPO}/${path}${url.search}`, {
    method: request.method,
    headers: { Authorization: `Bearer ${env.CODEX_GH_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'megavan-codex-editor', ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body,
  });
  return new Response(r.body, { status: r.status, headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'no-store' } });
}
