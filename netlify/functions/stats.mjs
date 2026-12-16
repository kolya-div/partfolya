// Returns visit statistics as JSON.
// Requires the password (STATS_KEY in Netlify) in the x-stats-key header. Without STATS_KEY nobody gets in.
import { getStore } from '@netlify/blobs';

async function keys(store, prefix) {
  const out = [];
  for await (const page of store.list({ prefix, paginate: true })) {
    for (const b of page.blobs) out.push(b.key);
  }
  return out;
}

export default async (req) => {
  // The password is stored only as the STATS_KEY environment variable in Netlify.
  // Spaces are ignored, so "Word 123" and "Word123" are the same password.
  const norm = s => String(s || '').replace(/\s+/g, '');
  const secret = norm((typeof Netlify !== 'undefined' && Netlify.env.get('STATS_KEY')) || process.env.STATS_KEY);
  const given = norm(req.headers.get('x-stats-key') || new URL(req.url).searchParams.get('key'));
  if (!secret || given !== secret) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  }

  const store = getStore({ name: 'visits-v2', consistency: 'strong' });
  const [views, uniq, dayVisitors] = await Promise.all([keys(store, 'view/'), keys(store, 'uniq/'), keys(store, 'day/')]);

  const perDay = {}, countries = {};
  for (const k of views) {                       // view/<day>/<country>/<id>
    const [, day, country] = k.split('/');
    perDay[day] = perDay[day] || { views: 0, visitors: 0 };
    perDay[day].views++;
    countries[country] = (countries[country] || 0) + 1;
  }
  for (const k of dayVisitors) {                 // day/<day>/<id>
    const day = k.split('/')[1];
    perDay[day] = perDay[day] || { views: 0, visitors: 0 };
    perDay[day].visitors++;
  }

  const today = new Date().toISOString().slice(0, 10);
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    days.push({ date: d, ...(perDay[d] || { views: 0, visitors: 0 }) });
  }

  const body = {
    totalViews: views.length,
    uniqueVisitors: uniq.length,
    today: perDay[today] || { views: 0, visitors: 0 },
    last30Days: days,
    countries: Object.entries(countries).sort((a, b) => b[1] - a[1]).map(([country, views]) => ({ country, views })),
    updatedAt: new Date().toISOString()
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }
  });
};

export const config = { path: '/api/stats' };
