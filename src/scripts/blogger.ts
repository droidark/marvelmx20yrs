export interface BloggerPost {
  published: string;
  author: { name: string; url: string | null } | null;
  url: string;
  title: string;
  content: string;
  labels: string[];
  image: string | null;
}

export interface TopArticle {
  date: string;
  image: string | null;
  title: string;
  url: string;
}

interface TopArticleItem {
  published: string;
  images?: BloggerImage[];
  title: string;
  url: string;
}

interface BloggerPostItem extends Omit<BloggerPost, 'author' | 'labels' | 'image'> {
  author?: { displayName?: string; url?: string };
  images?: BloggerImage[];
  labels?: string[];
}

interface BloggerImage {
  url?: string;
}

interface BloggerPostsPage {
  items?: BloggerPostItem[];
  nextPageToken?: string;
}

export const BLOGGER_NEXT_PAGE_TOKEN_KEY = 'blogger:nextPageToken';
export let bloggerPosts: BloggerPost[] = [];

export function extractPostContent(html: string): string {
  const template = document.createElement('template');
  template.innerHTML = html;
  const fragment = template.content;
  fragment.querySelectorAll('script, style, noscript, template').forEach((element) => element.remove());

  fragment.querySelectorAll('article, blockquote, br, div, h1, h2, h3, h4, h5, h6, hr, li, p, section, td, th').forEach((element) => {
    element.before(' ');
    element.after(' ');
  });
  return (fragment.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function getPostImage(images: BloggerImage[] | undefined, postUrl: string): string | null {
  const source = images?.[0]?.url;
  if (!source) return null;

  try {
    const url = new URL(source, postUrl);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

export async function loadTopArticles(): Promise<(TopArticle | null)[]> {
  const response = await fetch('/api/blogger/top-articles');
  if (!response.ok) throw new Error(`HTTP ${response.status} al cargar Top Articles`);

  const { items }: { items: (TopArticleItem | null)[] } = await response.json();
  return items.map((item) => item && ({
    date: item.published,
    image: getPostImage(item.images, item.url),
    title: item.title,
    url: item.url,
  }));
}

export async function loadBloggerPosts(): Promise<BloggerPost[]> {
  const response = await fetch('/api/blogger/posts');
  if (!response.ok) throw new Error(`HTTP ${response.status} al cargar Blogger`);

  const { items = [], nextPageToken }: BloggerPostsPage = await response.json();
  bloggerPosts = items.map(({ published, url, title, content, labels, author, images }) => ({
    published,
    author: author?.displayName ? { name: author.displayName, url: author.url || null } : null,
    url,
    title,
    labels: labels ?? [],
    content: extractPostContent(content),
    image: getPostImage(images, url),
  }));

  try {
    if (nextPageToken) sessionStorage.setItem(BLOGGER_NEXT_PAGE_TOKEN_KEY, nextPageToken);
    else sessionStorage.removeItem(BLOGGER_NEXT_PAGE_TOKEN_KEY);
  } catch {
    // La carga de entradas sigue disponible si el navegador bloquea sessionStorage.
  }

  return bloggerPosts;
}
