export const BLOG_CATEGORIES = [
  'Safety Guide',
  'License Guide',
  'Driving Tips',
  'Faisalabad Routes',
  'Car Care',
  'Road Signs',
] as const;

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogSeoCheck {
  id: string;
  label: string;
  passed: boolean;
  tip: string;
}

export interface BlogSeoAnalysis {
  score: number;
  wordCount: number;
  readTimeMinutes: number;
  headingCount: number;
  internalLinkCount: number;
  checks: BlogSeoCheck[];
}

/**
 * Converts an article title into a clean, URL-safe slug.
 */
export function slugifyBlogTitle(title: string, fallbackId?: string): string {
  const cleaned = String(title || '')
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (cleaned) return cleaned;
  const safeId = String(fallbackId || 'article')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return safeId ? `article-${safeId.slice(0, 12)}` : 'article';
}

export function getBlogPostSlug(post: { slug?: string; title?: string; id?: string }): string {
  if (post.slug && post.slug.trim()) {
    return slugifyBlogTitle(post.slug, post.id);
  }
  return slugifyBlogTitle(post.title || '', post.id);
}

/**
 * Returns true when a blog post is publicly visible (Published or Scheduled past due).
 */
export function isBlogPostPublic(post: { status?: string; scheduledAt?: string }): boolean {
  if (!post.status || post.status === 'Published') return true;
  if (post.status === 'Scheduled' && post.scheduledAt) {
    const scheduledMs = Date.parse(post.scheduledAt);
    return !Number.isNaN(scheduledMs) && scheduledMs <= Date.now();
  }
  return false;
}

export function stripBlogMarkdown(content: string): string {
  if (!content) return '';
  return content
    .split('\n')
    .map((line) => {
      let l = line.trim();
      if (!l) return '';
      if (l.startsWith('|=callout-tip=|')) return l.slice('|=callout-tip=|'.length);
      if (l.startsWith('|=callout-warn=|')) return l.slice('|=callout-warn=|'.length);
      if (l.startsWith('|=faq=|')) {
        const parts = l.slice('|=faq=|'.length).split('|');
        return parts.join(' ');
      }
      if (l.startsWith('|=cta-banner=|')) {
        const parts = l.slice('|=cta-banner=|'.length).split('|');
        return parts[0] || '';
      }
      if (l.startsWith('|=layout-')) {
        const pipeIdx = l.lastIndexOf('|');
        l = pipeIdx > -1 ? l.slice(pipeIdx + 1) : '';
      }
      l = l
        .replace(/^\|=(?:center|right|justify)=\|/, '')
        .replace(/^#+\s+/, '')
        .replace(/^>\s+/, '')
        .replace(/^[-*+]\s+/, '')
        .replace(/^\d+\.\s+/, '')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1')
        .replace(/__(.*?)__/g, '$1')
        .replace(/`([^`]+)`/g, '$1');
      return l.trim();
    })
    .filter(Boolean)
    .join(' ');
}

export function estimateReadTimeMinutes(content: string): number {
  const words = stripBlogMarkdown(content).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function extractFaqItems(content: string): BlogFaqItem[] {
  if (!content) return [];
  const items: BlogFaqItem[] = [];
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|=faq=|')) {
      const [question, ...rest] = trimmed.slice('|=faq=|'.length).split('|');
      const answer = rest.join('|').trim();
      if (question?.trim() && answer) {
        items.push({ question: question.trim(), answer });
      }
    }
  }
  return items;
}

/**
 * Evaluates article content and metadata against Google on-page SEO best practices.
 */
export function analyzeBlogSeo(post: {
  title?: string;
  slug?: string;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeywords?: string;
  imageUrl?: string;
  imageAlt?: string;
}): BlogSeoAnalysis {
  const title = (post.title || '').trim();
  const content = post.content || '';
  const plainText = stripBlogMarkdown(content);
  const words = plainText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const readTimeMinutes = Math.max(1, Math.ceil(wordCount / 180));
  const headingCount = content
    .split('\n')
    .filter((line) => /^#{2,3}\s+/.test(line.trim())).length;

  const internalLinkMatches = content.match(
    /\]\(\/(?:services|pricing|rentals|car-sale|quiz|biometric-transfer|about|contact|blog|faq)[^)]*\)|\|=cta-banner=\|/gi
  );
  const internalLinkCount = internalLinkMatches ? internalLinkMatches.length : 0;

  const primaryKeyword = (post.focusKeywords || '')
    .split(',')[0]
    .trim()
    .toLowerCase();

  const metaTitle = (post.metaTitle || title).trim();
  const metaDesc = (post.metaDescription || '').trim();
  const slug = getBlogPostSlug({ slug: post.slug, title });

  const hasKeywordInTitle = primaryKeyword
    ? title.toLowerCase().includes(primaryKeyword) || metaTitle.toLowerCase().includes(primaryKeyword)
    : false;
  const hasKeywordInMeta = primaryKeyword
    ? metaDesc.toLowerCase().includes(primaryKeyword)
    : false;
  const hasKeywordInBody = primaryKeyword
    ? plainText.toLowerCase().includes(primaryKeyword)
    : false;

  const checks: BlogSeoCheck[] = [
    {
      id: 'title',
      label: 'Meta Title length (30–60 chars)',
      passed: metaTitle.length >= 30 && metaTitle.length <= 65,
      tip: `Currently ${metaTitle.length} characters`,
    },
    {
      id: 'description',
      label: 'Meta Description (110–160 chars)',
      passed: metaDesc.length >= 110 && metaDesc.length <= 165,
      tip: `Currently ${metaDesc.length} characters`,
    },
    {
      id: 'keyword',
      label: 'Focus Keyword in Title, Description & Body',
      passed: Boolean(primaryKeyword) && hasKeywordInTitle && hasKeywordInMeta && hasKeywordInBody,
      tip: primaryKeyword ? `Keyword: "${primaryKeyword}"` : 'Add a focus keyword first',
    },
    {
      id: 'length',
      label: 'Article depth (300+ words, ideal 600+)',
      passed: wordCount >= 300,
      tip: `${wordCount} words (${readTimeMinutes} min read)`,
    },
    {
      id: 'headings',
      label: 'Structured Subheadings (2+ H2/H3)',
      passed: headingCount >= 2,
      tip: `${headingCount} headings found`,
    },
    {
      id: 'imageAlt',
      label: 'Cover Image + SEO Alt Text',
      passed: Boolean(post.imageUrl && post.imageAlt && post.imageAlt.trim().length >= 5),
      tip: post.imageAlt ? 'Alt text added' : 'Describe your cover image',
    },
    {
      id: 'internalLinks',
      label: 'Internal Link / CTA to GoDriveify pages',
      passed: internalLinkCount >= 1,
      tip: `${internalLinkCount} internal link(s) or CTA block`,
    },
    {
      id: 'slug',
      label: 'Clean SEO URL Slug',
      passed: /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length >= 4,
      tip: `/blog/${slug}`,
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return {
    score,
    wordCount,
    readTimeMinutes,
    headingCount,
    internalLinkCount,
    checks,
  };
}
