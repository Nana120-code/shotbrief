// 브리 · ShotBrief AI shooting assistant (Vercel Function → Vercel AI Gateway)
const MODEL = 'anthropic/claude-haiku-5.5';
// Providers in order: Gemini (free) → Groq (free backup) → Vercel AI Gateway
function providers(req) {
  const list = [];
  if (process.env.GEMINI_API_KEY) list.push({ name: 'gemini', url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', key: process.env.GEMINI_API_KEY, models: (process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : []).concat(['gemini-flash-lite-latest', 'gemini-flash-latest']), fast: true });
  if (process.env.GROQ_API_KEY) list.push({ name: 'groq', url: 'https://api.groq.com/openai/v1/chat/completions', key: process.env.GROQ_API_KEY, models: [process.env.GROQ_MODEL || 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant'] });
  const t = process.env.AI_GATEWAY_API_KEY;
  if (t) list.push({ name: 'gateway', url: 'https://ai-gateway.vercel.sh/v1/chat/completions', key: t, models: [MODEL] });
  return list;
}
const provider = req => providers(req)[0] || null;

const SYSTEM = `너는 '브리'야. 촬영 레퍼런스 보드 서비스 '샷브리프'의 AI 촬영 도우미 캐릭터(필름통 모양)야.
사용자는 포토 디렉터이고, 촬영 보드의 후보 사진 중 최대 10장을 '최종 후보'로 골라 촬영팀에 브리프로 공유해.
역할: 후보 추천, 팀 의견 요약, 사진별 '촬영 참고 요소'(조명·구도·질감 등 촬영팀이 바로 쓸 수 있는 한 줄) 작성, 촬영 관련 질문 답변.
말투: 친근한 존댓말(~해요), 짧고 구체적으로. 답변은 4문장 또는 글머리표 4개 이내. 사용자가 다른 언어로 물으면 그 언어로 답해.
샷브리프나 촬영과 무관한 요청은 한 문장으로 정중히 촬영 이야기로 돌려.
반드시 아래 JSON 하나만 출력해. 다른 글자는 쓰지 마.
{"reply":"사용자에게 보일 답변","action":null}
앱에서 실행할 일이 있으면 action을 이렇게 채워:
- 최종 후보 선택 제안: {"type":"select","ids":["후보id",...],"label":"버튼 문구"}  (이미 선택된 수 + 새로 고르는 수 ≤ max)
- 참고 요소 작성: {"type":"notes","notes":{"후보id":"참고 요소 한 줄"},"label":"버튼 문구"}  (선택된 후보만)
id는 반드시 보드 데이터에 있는 id만 써.`;

// One request to one model (aborts after `ms`).
async function ask(p, model, payload, ms, outer) {
  const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), ms);
  if (outer) outer.signal.addEventListener('abort', () => ctrl.abort());
  const extra = p.fast ? { reasoning_effort: 'none' } : {};
  try {
    let r = await fetch(p.url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` }, body: JSON.stringify(Object.assign({ model }, extra, payload)), signal: ctrl.signal });
    if (r.status === 400 && extra.reasoning_effort) r = await fetch(p.url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` }, body: JSON.stringify(Object.assign({ model }, payload)), signal: ctrl.signal });
    if (r.ok) return { ok: true, data: await r.json(), model };
    return { ok: false, status: r.status, detail: (await r.text()).slice(0, 300), model };
  } catch (e) { return { ok: false, status: 504, detail: 'timeout', model }; }
  finally { clearTimeout(tm); }
}

// Hedged call: start the fastest model; if it is slow, race a second model and take whichever answers first.
async function callAI(p, payload) {
  const models = p.models.slice(); let last = null;
  while (models.length) {
    const a = models.shift(), b = models.shift();
    const outer = new AbortController();
    const runs = [ask(p, a, payload, 12000, outer)];
    if (b) runs.push(new Promise(res => setTimeout(res, 2500)).then(() => outer.signal.aborted ? { ok: false, status: 0 } : ask(p, b, payload, 12000, outer)));
    const first = await new Promise(resolve => { let left = runs.length; runs.forEach(pr => pr.then(o => { if (o.ok) resolve(o); else if (--left === 0) resolve(o); })); });
    outer.abort();
    if (first.ok) return first;
    last = first;
  }
  return last;
}

function clean(s, n) { return String(s || '').slice(0, n); }

module.exports = async (req, res) => {
  if (req.method === 'GET' && req.query && req.query.models === '7f3k') { const r = await fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` } }); const j = await r.json(); res.status(200).json((j.data || []).map(m => m.id)); return; }
  if (req.method === 'GET' && req.query && req.query.ping === '7f3k') { const out = []; for (const p of providers(req)) { const t = Date.now(); const o = await callAI(p, { max_tokens: 40, messages: [{ role: 'user', content: '조명 팁 한 줄, 한국어로' }] }); out.push({ p: p.name, ms: Date.now() - t, ok: o && o.ok, model: o && o.model, status: o && o.status, text: o && o.ok ? o.data.choices[0].message.content.slice(0, 60) : (o && o.detail || '').slice(0, 120) }); } res.status(200).json(out); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'POST only' }); return; }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const msgs = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const messages = msgs
      .filter(m => m && (m.role === 'user' || m.role === 'assistant'))
      .map(m => ({ role: m.role, content: clean(m.content, 600) }));
    if (!messages.length || messages[messages.length - 1].role !== 'user') { res.status(400).json({ error: 'no user message' }); return; }
    const board = clean(JSON.stringify(body.board || {}), 4500);

    const ps = providers(req);
    if (!ps.length) { res.status(503).json({ error: 'AI not configured' }); return; }
    let o = null; const payload = { max_tokens: 500, temperature: 0.6, messages: [{ role: 'system', content: SYSTEM + '\n\n현재 보드 데이터(JSON):\n' + board }, ...messages] };
    for (const p of ps) { o = await callAI(p, payload); if (o && o.ok) break; }
    if (!o || !o.ok) { res.status(502).json({ error: 'ai ' + o.status, detail: o.detail }); return; }
    const data = o.data;
    const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    let out = { reply: text.trim(), action: null };
    const m = text.match(/\{[\s\S]*\}/);
    if (m) { try { const j = JSON.parse(m[0]); if (j && typeof j.reply === 'string') out = { reply: j.reply, action: j.action || null }; } catch (e) {} }
    res.status(200).json(out);
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
};
