// Perantara Xtok: mengambil daftar video dari TikWM lewat server Vercel
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const kata = String(req.query.q || '').slice(0, 80);
  const url = 'https://www.tikwm.com/api/' + (kata
    ? 'feed/search?count=20&keywords=' + encodeURIComponent(kata)
    : 'feed/list?region=ID&count=20');
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' } });
    const j = await r.json();
    if (!r.ok || j.code !== 0) return res.status(502).json({ error: j.msg || 'TikWM ' + r.status });
    res.setHeader('Cache-Control', 's-maxage=120');
    res.status(200).json(j);
  } catch (e) {
    res.status(502).json({ error: 'TikWM tidak bisa dihubungi' });
  }
};
