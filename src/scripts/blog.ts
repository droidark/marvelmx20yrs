import 'bootstrap/js/dist/carousel';
import { BACK_TO_TOP_THRESHOLD } from './constants';
import { loadBloggerPosts, loadTopArticles, type BloggerPost, type TopArticle } from './blogger';

const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });
const blogList = document.querySelector<HTMLElement>('#blog-posts');
const topArticles = document.querySelector<HTMLElement>('[data-top-articles]');

if (blogList) {
  void loadBloggerPosts()
    .then((posts) => renderBloggerPosts(blogList, posts))
    .catch((error: unknown) => {
      console.error('No se pudieron cargar las entradas de Blogger.', error);
    });
}

if (topArticles) {
  void loadTopArticles()
    .then((posts) => renderTopArticles(topArticles, posts))
    .catch((error: unknown) => {
      console.error('No se pudieron cargar los artículos destacados de Blogger.', error);
    });
}

function renderTopArticles(list: HTMLElement, posts: (TopArticle | null)[]) {
  list.querySelectorAll<HTMLLIElement>('li').forEach((row, index) => {
    const post = posts[index];
    row.hidden = !post;
    if (!post) return;

    const link = row.querySelector('a');
    const heading = row.querySelector('h3');
    const date = row.querySelector('time');
    const image = row.querySelector('img');
    if (!link || !heading || !date || !image) return;

    setBlogLink(link, post.url);
    heading.textContent = post.title;
    setBlogDate(date, post.date);
    image.hidden = !post.image;
    if (post.image) image.src = post.image;
    else image.removeAttribute('src');
  });
}

function renderBloggerPosts(list: HTMLElement, posts: BloggerPost[]) {
  const locale = document.documentElement.lang || 'es-MX';
  const cards = list.querySelectorAll<HTMLElement>('[data-blogger-card]');
  const empty = list.querySelector<HTMLElement>('[data-blogger-empty]');

  list.dataset.bloggerLoaded = '';
  list.querySelectorAll<HTMLElement>('[data-blogger-demo]').forEach((element) => {
    element.hidden = true;
    element.querySelector('iframe')?.removeAttribute('src');
  });
  if (empty) empty.hidden = posts.length > 0;

  cards.forEach((card, index) => {
    const post = posts[index];
    card.hidden = !post;
    if (!post) return;

    const copy = card.querySelector<HTMLElement>('.blog-post-copy');
    const title = card.querySelector<HTMLAnchorElement>('[data-blogger-title]');
    const content = card.querySelector<HTMLElement>('[data-blogger-content]');
    const labels = card.querySelector<HTMLElement>('[data-blogger-labels]');
    const date = card.querySelector<HTMLTimeElement>('[data-blogger-date]');
    const dateLink = card.querySelector<HTMLElement>('[data-blogger-date-link]');
    const author = card.querySelector<HTMLElement>('[data-blogger-author]');
    const authorLink = author?.querySelector('a');
    const comments = card.querySelector<HTMLAnchorElement>('[data-blogger-comments]');
    const cover = card.querySelector<HTMLAnchorElement>('[data-blogger-cover]');
    const image = cover?.querySelector('img');
    if (!copy || !title || !content || !labels || !date || !dateLink || !author || !authorLink || !comments || !cover || !image) return;

    card.classList.remove('blog-post--callout');
    card.lang = locale;
    copy.hidden = false;

    title.textContent = post.title;
    content.textContent = post.content;
    content.hidden = !post.content;
    labels.textContent = post.labels.join(' · ');
    labels.hidden = post.labels.length === 0;

    setBlogDate(date, post.published);
    dateLink.hidden = date.hidden;
    dateLink.removeAttribute('href');

    author.hidden = !post.author;
    authorLink.textContent = post.author?.name ?? '';
    setBlogLink(authorLink, post.author?.url);
    comments.removeAttribute('href');

    cover.setAttribute('aria-label', post.title);
    cover.hidden = !post.image;
    if (post.image) image.src = post.image;
    else image.removeAttribute('src');

    setBlogLink(title, post.url);
    setBlogLink(cover, post.url);
  });
}

function setBlogDate(time: HTMLTimeElement, value: string) {
  const date = new Date(value);
  time.hidden = Number.isNaN(date.getTime());
  time.dateTime = time.hidden ? '' : date.toISOString();
  time.textContent = time.hidden ? '' : formatDate.format(date);
}

function setBlogLink(link: HTMLAnchorElement, url?: string | null) {
  if (url && /^https?:\/\//i.test(url)) link.href = url;
  else link.removeAttribute('href');
}

const backToTop = document.querySelector<HTMLAnchorElement>('#edgtf-back-to-top');

if (backToTop) {
  const updateBackToTop = () => {
    const { scrollY, innerHeight } = window;
    const isVisible = scrollY > 0 && scrollY + innerHeight / 2 >= BACK_TO_TOP_THRESHOLD;
    backToTop.classList.toggle('is-visible', isVisible);
  };

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  window.addEventListener('resize', updateBackToTop);
  window.addEventListener('pageshow', updateBackToTop);
  updateBackToTop();

  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    document.body.focus({ preventScroll: true });
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  });
}

document.querySelectorAll<HTMLButtonElement>('[data-blog-like]').forEach((button) => {
  const total = button.querySelector('[data-like-total]');
  const heart = button.querySelector('.blog-heart');
  if (!total || !heart) return;

  const baseCount = Number(button.dataset.likeCount);
  const key = `playerx-blog-like:${button.dataset.blogLike}`;
  let liked = false;

  try {
    liked = localStorage.getItem(key) === 'true';
  } catch {
    // The button still works for the current page when storage is unavailable.
  }

  const render = () => {
    button.setAttribute('aria-pressed', String(liked));
    total.textContent = String(baseCount + Number(liked));
    heart.textContent = liked ? '♥' : '♡';
  };

  render();
  button.addEventListener('click', () => {
    liked = !liked;
    render();
    try {
      localStorage.setItem(key, String(liked));
    } catch {
      // Private storage settings can prevent persistence.
    }
  });
});
