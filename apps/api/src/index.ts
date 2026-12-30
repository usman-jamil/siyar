// The like counter. One Worker, one table.
//
//   GET    /api/likes          { "al-khansa": 3 }: every story that has a like
//   POST   /api/likes/<slug>   adds a like and answers { "likes": 4 }
//   DELETE /api/likes/<slug>   takes one back and answers { "likes": 3 }
//
// Nothing about a visitor is stored or logged. The browser remembers what it liked.
import slugs from '../../../packages/content/dist/slugs.json' with { type: 'json' };

const SITE_ORIGIN = 'https://siyar.logfn.io';
const SLUGS: ReadonlySet<string> = new Set(slugs);

const LIKE =
  'INSERT INTO story_likes (slug, likes) VALUES (?1, 1) ON CONFLICT (slug) DO UPDATE SET likes = likes + 1 RETURNING likes';
const UNLIKE = 'UPDATE story_likes SET likes = likes - 1 WHERE slug = ?1 AND likes > 0 RETURNING likes';

const isAllowed = (origin: string | null, env: Env) =>
  origin !== null && (origin === SITE_ORIGIN || env.DEV_ORIGINS.split(',').includes(origin));

const answer = async (request: Request, env: Env, trusted: boolean): Promise<Response> => {
  const [, api, likes, slug, ...rest] = new URL(request.url).pathname.split('/');
  if (api !== 'api' || likes !== 'likes' || rest.length) return refuse('not-found', 404);

  if (slug === undefined) {
    if (request.method !== 'GET') return refuse('method', 405);
    const { results } = await env.DB.prepare('SELECT slug, likes FROM story_likes WHERE likes > 0').all<{
      slug: string;
      likes: number;
    }>();
    return Response.json(Object.fromEntries(results.map((row) => [row.slug, row.likes])));
  }

  if (!SLUGS.has(slug)) return refuse('not-found', 404);
  // The answer to a preflight. The headers that matter are added to every answer below.
  if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
  if (request.method !== 'POST' && request.method !== 'DELETE') return refuse('method', 405);
  // CORS only hides the answer from another site. This stops its request from counting.
  if (!trusted) return refuse('origin', 403);

  const { success } = await env.RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') ?? '' });
  if (!success) return refuse('busy', 429);

  const likesNow = await env.DB.prepare(request.method === 'POST' ? LIKE : UNLIKE)
    .bind(slug)
    .first<number>('likes');
  // An unlike finds no row when the count is already 0.
  return Response.json({ likes: likesNow ?? 0 });
};

const refuse = (error: string, status: number) => Response.json({ error }, { status });

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const trusted = isAllowed(origin, env);
    let response: Response;
    try {
      response = await answer(request, env, trusted);
    } catch (error) {
      // Never logs the request, which would hold the visitor's address.
      console.error(error instanceof Error ? error.message : 'unknown error');
      response = refuse('unavailable', 503);
    }
    response.headers.set('Cache-Control', 'no-store');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('Vary', 'Origin');
    if (trusted && origin) {
      response.headers.set('Access-Control-Allow-Origin', origin);
      response.headers.set('Access-Control-Allow-Methods', 'GET, POST, DELETE');
      // The browser asks before an unlike. Remembering the answer for a day saves requests.
      response.headers.set('Access-Control-Max-Age', '86400');
    }
    return response;
  },
} satisfies ExportedHandler<Env>;
