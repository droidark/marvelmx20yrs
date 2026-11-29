import { resolve } from 'node:path';
import express from 'express';
import nunjucks from 'nunjucks';
import { BLOG_ID, FETCH_IMAGES, MAX_POSTS_PER_PAGE, ORDER_BY, POPULAR_POST_IDS } from '../src/scripts/constants.ts';

const app = express();
const viewsDirectory = resolve(import.meta.dirname, 'views');
const outputDirectory = resolve(import.meta.dirname, '../docs');
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 3000);
const apiKey = process.env.BLOGGER_API_KEY;
const bloggerPostsUrl = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(BLOG_ID)}/posts`;

nunjucks.configure(viewsDirectory, { autoescape: true, express: app, noCache: true });
app.use(express.static(outputDirectory));

app.get('/', (_request, response) => {
  response.render('index.njk');
});

app.get('/post', (_request, response) => {
  response.render('post.njk');
});

app.use('/api/blogger', (_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  if (!apiKey) {
    return response.status(503).json({ error: 'Falta configurar BLOGGER_API_KEY.' });
  }
  next();
});

app.get('/api/blogger/posts', async (_request, response) => {
  const endpoint = new URL(bloggerPostsUrl);
  endpoint.search = new URLSearchParams({
    key: apiKey,
    maxResults: String(MAX_POSTS_PER_PAGE),
    orderBy: ORDER_BY,
    fetchImages: String(FETCH_IMAGES),
  }).toString();

  try {
    const upstream = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    if (!upstream.ok) {
      console.error(`Blogger respondió con HTTP ${upstream.status}.`);
      return response.status(502).json({ error: 'Blogger no pudo entregar las entradas.' });
    }

    const { items = [], nextPageToken } = await upstream.json();
    return response.json({ items, nextPageToken });
  } catch {
    return response.status(502).json({ error: 'No se pudo consultar Blogger.' });
  }
});

app.get('/api/blogger/top-articles', async (_request, response) => {
  const query = new URLSearchParams({
    key: apiKey,
    fetchImages: String(FETCH_IMAGES),
    fields: 'title,published,url,images(url)',
  });
  const signal = AbortSignal.timeout(10000);

  const items = await Promise.all(POPULAR_POST_IDS.map(async (postId) => {
    const endpoint = new URL(`${bloggerPostsUrl}/${encodeURIComponent(postId)}`);
    endpoint.search = query.toString();

    try {
      const upstream = await fetch(endpoint, { signal });
      return upstream.ok ? await upstream.json() : null;
    } catch {
      return null;
    }
  }));

  if (items.every((item) => item === null)) {
    return response.status(502).json({ error: 'No se pudieron consultar los artículos destacados de Blogger.' });
  }

  return response.json({ items });
});

const server = app.listen(port, host, () => {
  console.log(`Vista previa en http://${host}:${server.address().port}`);
});
