export default function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.json({ key: process.env.GOOGLE_MAPS_KEY || '' });
}
