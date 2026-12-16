// Records one page view. No IP addresses, no cookies: only a random visitor id
// from the browser, the day and the country that Netlify reports.
import { getStore } from '@netlify/blobs';

const BOTS = /bot|crawl|spider|preview|headless|lighthouse|monitor|curl|wget/i;

export default async (req, context) => {
  if (req.method !== 'POST') return new Response(null, { status: 204 });
  if (BOTS.test(req.headers.get('user-agent') || '')) return new Response(null, { status: 204 });

  let id = '';
  try { ({ id } = await req.json()); } catch { /* ignore */ }
  if (!/^[a-z0-9-]{8,64}$/i.test(id || '')) return new Response('bad id', { status: 400 });

  const store = getStore({ name: 'visits-v2', consistency: 'strong' });
  const day = new Date().toISOString().slice(0, 10);
  const country = ((context.geo && context.geo.country && context.geo.country.code) || 'XX')
    .toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2) || 'XX';
  const rnd = Math.random().toString(36).slice(2, 8);

  await store.set(`view/${day}/${country}/${Date.now()}-${rnd}`, '1');
  if (!(await store.get(`uniq/${id}`))) await store.set(`uniq/${id}`, `${day}/${country}`);
  if (!(await store.get(`day/${day}/${id}`))) await store.set(`day/${day}/${id}`, '1');
  return new Response(null, { status: 204 });
};

export const config = { path: '/api/track' };
