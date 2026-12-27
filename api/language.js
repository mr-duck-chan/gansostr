const spanishCountries = new Set([
  'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT',
  'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
]);

export default function language(req, res) {
  const country = req.headers['x-vercel-ip-country'];
  res.setHeader('Cache-Control', 'private, no-store');
  if (!country || country === 'XX') return res.status(204).end();
  return res.json(spanishCountries.has(country) ? 'es' : 'en');
}
