// 브리 photo analysis: Gemini vision reads a pin photo and returns shooting notes.
const PROMPT = `너는 촬영 레퍼런스 분석가야. 이 사진을 보고 촬영팀이 바로 쓸 수 있게 한국어로 짧게 분석해.
반드시 JSON 하나만 출력해:
{"title":"사진을 설명하는 짧은 한국어 제목(12자 이내)","tone":"색감 요약(예: 웜 베이지 · 저채도 · 부드러운 대비)","texture":"보이는 소재/질감 요약(예: 니트 · 매트한 코튼)","tTip":"질감이 살도록 찍는 촬영 팁 한 줄(렌즈/거리 포함)","light":"사진의 조명 분석(방향 · 성격)","gear":"재현에 필요한 조명 장비 한 줄","tags":["색감|질감|조명|구도|스타일링|소품|포즈|장소 중 2~3개"]}`;
module.exports = async (req, res) => {
  const u = String((req.query && req.query.u) || '');
  if (!/^https:\/\/i\.pinimg\.com\//.test(u)) { res.status(400).json({ error: 'bad url' }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(503).json({ error: 'AI not configured' }); return; }
  try {
    const img = await fetch(u.replace(/\/\d+x\//, '/474x/'), { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!img.ok) { res.status(404).json({ error: 'image' }); return; }
    const b64 = Buffer.from(await img.arrayBuffer()).toString('base64');
    const mime = img.headers.get('content-type') || 'image/jpeg';
    let last = null; const tries = [];
    for (const model of ['gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-flash-lite-latest']) {
      const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 14000);
      let r; try { r = await fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, max_tokens: 700, temperature: 0.3, messages: [{ role: 'user', content: [{ type: 'text', text: PROMPT }, { type: 'image_url', image_url: { url: `data:${mime};base64,${b64}` } }] }] }), signal: ctrl.signal,
      }); } catch (er) { clearTimeout(tm); tries.push(model + ':timeout'); continue; }
      clearTimeout(tm);
      if (r.ok) {
        const d = await r.json(); const t = (d.choices && d.choices[0].message.content) || '';
        const m = t.match(/\{[\s\S]*\}/); if (!m) { last = 'no json'; continue; }
        const j = JSON.parse(m[0]);
        res.setHeader('Cache-Control', 's-maxage=604800');
        res.status(200).json(j); return;
      }
      last = r.status; tries.push(model + ':' + r.status + ':' + (await r.text()).slice(0, 160)); if (![429, 500, 502, 503, 404].includes(r.status)) break;
    }
    // Backup: Groq vision model
    if (process.env.GROQ_API_KEY) {
      try {
        const ctrl = new AbortController(); const tm = setTimeout(() => ctrl.abort(), 15000);
        const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.GROQ_API_KEY}` }, signal: ctrl.signal,
          body: JSON.stringify({ model: 'meta-llama/llama-4-scout-17b-16e-instruct', max_tokens: 700, temperature: 0.3, messages: [{ role: 'user', content: [{ type: 'text', text: PROMPT }, { type: 'image_url', image_url: { url: `data:${mime};base64,${b64}` } }] }] }) });
        clearTimeout(tm);
        if (r.ok) { const d = await r.json(); const t = d.choices[0].message.content || ''; const m = t.match(/\{[\s\S]*\}/); if (m) { res.setHeader('Cache-Control', 's-maxage=604800'); res.status(200).json(JSON.parse(m[0])); return; } }
        tries.push('groq:' + r.status);
      } catch (e) { tries.push('groq:err'); }
    }
    res.status(502).json({ error: 'ai ' + last, tries });
  } catch (e) { res.status(500).json({ error: 'server error' }); }
};
