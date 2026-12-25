import { SUBJECTS, getSubject } from '@/config/subjects';

/**
 * Site-wide constants shared by the admin panel and the publishing API.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://studydex.io').replace(/\/+$/, '');

export const SITE_NAME = 'StudyDex';

export const BLOG_CATEGORY = 'Blog';

// Article categories: every study-guide subject, plus the blog.
export const CATEGORIES = [BLOG_CATEGORY, ...SUBJECTS.map((s) => s.label)];

export const DEFAULT_CATEGORY = BLOG_CATEGORY;
export const DEFAULT_AUTHOR_NAME = 'StudyDex Team';
export const DEFAULT_AUTHOR_ROLE = 'Study guides and exam prep';

// Where articles are listed.
export const BLOG_PATH = '/blog';
export const GUIDES_PATH = '/study-guides';

/** Absolute URL for a stored slug ("/my-post" -> "https://studydex.io/my-post"). */
export function absoluteUrl(path = '/') {
  return SITE_URL + (path.startsWith('/') ? path : '/' + path);
}

/** The subject for a category label or subject slug, or null (blog). */
export function subjectForCategory(category) {
  const raw = String(category || '').trim();
  return SUBJECTS.find((s) => s.label === raw) || getSubject(raw) || null;
}

/**
 * Stored slugs are full URL paths. The folder part follows from the page type
 * and category, and the editor only edits the last segment:
 *   static page  /about-us
 *   blog post    /blog/how-to-study
 *   study guide  /study-guides/economics/what-is-scarcity
 */
export function pathPrefix({ page_type: pageType, category } = {}) {
  if (pageType === 'page') return '/';
  const subject = subjectForCategory(category);
  return subject ? `${GUIDES_PATH}/${subject.slug}/` : `${BLOG_PATH}/`;
}

export const slugSegment = (slug) => String(slug || '').split('/').filter(Boolean).pop() || '';
