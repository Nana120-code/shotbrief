// Same-origin proxy for Pinterest images (so the app can read pixels for the palette).
module.exports = async (req, res) => {
  const u = String((req.query && req.query.u) || '');
  if (!/^https:\/\/i\.pinimg\.com\//.test(u)) { res.status(400).end('bad url'); return; }
  try {
    const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ShotBrief/1.0)' } });
    if (!r.ok) { res.status(r.status).end(); return; }
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', r.headers.get('content-type') || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, s-maxage=604800, max-age=86400');
    res.status(200).send(buf);
  } catch (e) { res.status(502).end(); }
};
