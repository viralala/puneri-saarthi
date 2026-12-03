// Pre-event Cloud Run smoke test (NOT the hackathon prototype, which is built on 5 Dec).
// Checks: public URL works, HTTPS camera/mic permissions work on a phone, Gemini key works server-side.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const page = fs.readFileSync(path.join(__dirname, 'index.html'));

async function geminiPing() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { ok: false, error: 'GEMINI_API_KEY not set on this service' };
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts: [{ text: 'Reply with one short Marathi greeting for a Pune Metro rider.' }] }] }),
  });
  const data = await r.json();
  if (!r.ok) return { ok: false, model: MODEL, error: data.error?.message || r.status };
  return { ok: true, model: MODEL, reply: data.candidates?.[0]?.content?.parts?.[0]?.text };
}

http.createServer(async (req, res) => {
  if (req.url === '/healthz') return res.end('ok');
  if (req.url === '/api/info') {
    // K_SERVICE / K_REVISION are set by Cloud Run; absent locally
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ service: process.env.K_SERVICE || 'local', revision: process.env.K_REVISION, node: process.versions.node }));
  }
  if (req.url === '/api/gemini-ping') {
    const out = await geminiPing().catch(e => ({ ok: false, error: e.message }));
    res.writeHead(out.ok ? 200 : 500, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(out));
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(page);
}).listen(PORT, () => console.log(`listening on ${PORT}`));
