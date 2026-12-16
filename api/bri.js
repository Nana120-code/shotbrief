// 브리 · ShotBrief AI shooting assistant (Vercel Function → Vercel AI Gateway)
const MODEL = 'anthropic/claude-haiku-5.5';
// Provider order: Gemini (free key) → Groq (free key) → Vercel AI Gateway
function provider(req) {
  if (process.env.GEMINI_API_KEY) return { name: 'gemini', url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', key: process.env.GEMINI_API_KEY, model: process.env.GEMINI_MODEL || 'gemini-flash-latest' };
  if (process.env.GROQ_API_KEY) return { name: 'groq', url: 'https://api.groq.com/openai/v1/chat/completions', key: process.env.GROQ_API_KEY, model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile' };
  const t = process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN;
  return t ? { name: 'gateway', url: 'https://ai-gateway.vercel.sh/v1/chat/completions', key: t, model: MODEL } : null;
}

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

function clean(s, n) { return String(s || '').slice(0, n); }

module.exports = async (req, res) => {
  if (req.method === 'GET' && req.query && req.query.diag === '7f3k') {
    const p = provider(req); let st = null, detail = '';
    if (p) { const r = await fetch(p.url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` }, body: JSON.stringify({ model: p.model, max_tokens: 20, messages: [{ role: 'user', content: '안녕' }] }) }); st = r.status; detail = (await r.text()).slice(0, 300); }
    res.status(200).json({ provider: p && p.name, model: p && p.model, st, detail }); return;
  }
  if (req.method !== 'POST') { res.status(405).json({ error: 'POST only' }); return; }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const msgs = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const messages = msgs
      .filter(m => m && (m.role === 'user' || m.role === 'assistant'))
      .map(m => ({ role: m.role, content: clean(m.content, 600) }));
    if (!messages.length || messages[messages.length - 1].role !== 'user') { res.status(400).json({ error: 'no user message' }); return; }
    const board = clean(JSON.stringify(body.board || {}), 6000);

    const p = provider(req);
    if (!p) { res.status(503).json({ error: 'AI not configured' }); return; }

    const r = await fetch(p.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${p.key}` },
      body: JSON.stringify({
        model: p.model, max_tokens: 900, temperature: 0.6,
        messages: [{ role: 'system', content: SYSTEM + '\n\n현재 보드 데이터(JSON):\n' + board }, ...messages],
      }),
    });
    if (!r.ok) { const t = await r.text(); res.status(502).json({ error: 'gateway ' + r.status, detail: t.slice(0, 300) }); return; }
    const data = await r.json();
    const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    let out = { reply: text.trim(), action: null };
    const m = text.match(/\{[\s\S]*\}/);
    if (m) { try { const j = JSON.parse(m[0]); if (j && typeof j.reply === 'string') out = { reply: j.reply, action: j.action || null }; } catch (e) {} }
    res.status(200).json(out);
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
};
