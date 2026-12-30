export default async function handler(req, res) {
  const ref = req.headers.referer || '';
  const site = req.headers['sec-fetch-site'];
  if (!ref.includes(req.headers.host) || (site && site !== 'same-origin')) {
    return res.status(403).send("najis numpang API orang");
  }

  const url = req.query.url;
  if (!url) return res.status(400).send("mana url nya bre");

  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  const buf = Buffer.from(await r.arrayBuffer());

  res.setHeader("Content-Type", r.headers.get("content-type") || "application/octet-stream");
  res.status(r.status).send(buf);
}
