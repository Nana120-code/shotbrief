// Resolve a Pinterest pin link → { title, image } via Pinterest oEmbed.
module.exports = async (req, res) => {
  try {
    let url = String((req.query && req.query.url) || '').trim();
    if (!/^https?:\/\/((?:[a-z0-9-]+\.)*pinterest\.[a-z.]+|pin\.it)\//i.test(url)) { res.status(400).json({ error: 'not a pin link' }); return; }
    const ua = { 'User-Agent': 'Mozilla/5.0 (compatible; ShotBrief/1.0)' };
    if (/pin\.it\//i.test(url)) { const r = await fetch(url, { redirect: 'follow', headers: ua }); url = r.url || url; }
    const m = url.match(/\/pin\/(?:[^/]*--)?(\d+)/);
    const canonical = m ? `https://www.pinterest.com/pin/${m[1]}/` : url.split('?')[0];
    const o = await fetch('https://www.pinterest.com/oembed.json?url=' + encodeURIComponent(canonical), { headers: ua });
    if (!o.ok) { res.status(404).json({ error: 'pin not found', status: o.status }); return; }
    const j = await o.json();
    let image = j.thumbnail_url || '';
    image = image.replace(/\/\d+x\//, '/736x/');
    res.setHeader('Cache-Control', 's-maxage=86400');
    res.status(200).json({ title: (j.title || '').trim(), author: j.author_name || '', image, url: canonical });
  } catch (e) { res.status(500).json({ error: 'server error' }); }
};
