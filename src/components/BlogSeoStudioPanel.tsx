import { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Globe,
  Sparkles,
  Zap,
  Tag,
  Link as LinkIcon,
  Smartphone,
  Monitor,
  RefreshCw,
} from 'lucide-react';
import {
  BLOG_CATEGORIES,
  analyzeBlogSeo,
  getBlogPostSlug,
  slugifyBlogTitle,
} from '../utils/blogSeo';

export interface BlogSeoEditableFields {
  title: string;
  slug?: string;
  category?: string;
  content: string;
  imageUrl: string;
  imageAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeywords?: string;
  excerpt?: string;
}

interface BlogSeoStudioPanelProps {
  post: BlogSeoEditableFields;
  onChange: (patch: Partial<BlogSeoEditableFields>) => void;
  onAutoGenerateSEO: () => void;
}

export default function BlogSeoStudioPanel({
  post,
  onChange,
  onAutoGenerateSEO,
}: BlogSeoStudioPanelProps) {
  const [serpDevice, setSerpDevice] = useState<'desktop' | 'mobile'>('desktop');
  const analysis = analyzeBlogSeo(post);

  const effectiveSlug = getBlogPostSlug({
    slug: post.slug,
    title: post.title,
  });
  const previewTitle =
    (post.metaTitle || post.title || 'Your Article Title | GoDriveify').trim();
  const previewDesc = (
    post.metaDescription ||
    post.excerpt ||
    'Write a compelling summary so Pakistani drivers click your article on Google Search.'
  ).trim();

  const metaTitleLen = (post.metaTitle || '').length;
  const metaDescLen = (post.metaDescription || '').length;

  const scoreTone =
    analysis.score >= 75
      ? {
          badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
          bar: 'bg-emerald-500',
          label: 'Google Ready',
        }
      : analysis.score >= 50
        ? {
            badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
            bar: 'bg-amber-500',
            label: 'Good Progress',
          }
        : {
            badge: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
            bar: 'bg-[#FF7112]',
            label: 'Needs SEO',
          };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden text-left">
      {/* Studio Header with Score Pill */}
      <div className="bg-gradient-to-r from-slate-950 via-[#002060] to-slate-900 px-5 py-4 border-b border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FF7112]" />
            <h3 className="text-xs font-black text-white uppercase tracking-widest">
              SEO Ranking Studio
            </h3>
          </div>
          <button
            type="button"
            onClick={onAutoGenerateSEO}
            className="px-2.5 py-1.5 bg-[#FF7112] hover:bg-[#E05A00] text-white rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer shadow-sm"
            title="Auto-fill Meta Title, Description & Focus Keywords"
          >
            <Zap className="w-3 h-3" /> Auto SEO
          </button>
        </div>

        {/* Score Meter */}
        <div className="mt-3 bg-white/5 border border-white/10 rounded-xl p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-300 font-bold">Google SEO Score</span>
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${scoreTone.badge}`}
              >
                {scoreTone.label}
              </span>
              <span className="text-white font-black text-sm">
                {analysis.score}%
              </span>
            </div>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full ${scoreTone.bar} transition-all duration-300`}
              style={{ width: `${analysis.score}%` }}
            />
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Category & URL Slug */}
        <div className="space-y-3">
          <div>
            <label className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">
              <Tag className="w-3 h-3 text-[#FF7112]" /> Article Category
            </label>
            <select
              value={post.category || 'Safety Guide'}
              onChange={(e) => onChange({ category: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-800 focus:ring-1 focus:ring-[#FF7112] outline-none"
            >
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-wider">
                <LinkIcon className="w-3 h-3 text-[#FF7112]" /> SEO URL Slug
              </label>
              <button
                type="button"
                onClick={() =>
                  onChange({ slug: slugifyBlogTitle(post.title) })
                }
                className="text-[10px] font-bold text-[#002060] hover:text-[#FF7112] flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-2.5 h-2.5" /> From Title
              </button>
            </div>
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:ring-1 focus-within:ring-[#FF7112]">
              <span className="pl-3 pr-1 text-[10px] font-mono text-slate-400 shrink-0">
                /blog/
              </span>
              <input
                type="text"
                className="w-full bg-transparent pr-3 py-2.5 text-xs font-mono font-bold text-slate-800 outline-none"
                placeholder="faisalabad-driving-test-tips"
                value={post.slug ?? ''}
                onChange={(e) =>
                  onChange({
                    slug: e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9-]+/g, '-'),
                  })
                }
              />
            </div>
          </div>
        </div>

        {/* Live Google Search Snippet Preview */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <Globe className="w-3 h-3 text-[#002060]" /> Google SERP Preview
            </span>
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setSerpDevice('desktop')}
                className={`p-1 rounded cursor-pointer ${
                  serpDevice === 'desktop'
                    ? 'bg-[#002060] text-white'
                    : 'text-slate-400'
                }`}
                title="Desktop Preview"
              >
                <Monitor className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setSerpDevice('mobile')}
                className={`p-1 rounded cursor-pointer ${
                  serpDevice === 'mobile'
                    ? 'bg-[#002060] text-white'
                    : 'text-slate-400'
                }`}
                title="Mobile Preview"
              >
                <Smartphone className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div
            className={`bg-white rounded-lg border border-slate-200 p-3 ${
              serpDevice === 'mobile' ? 'max-w-[270px]' : 'w-full'
            }`}
          >
            <p className="text-[10px] text-emerald-700 font-medium truncate">
              https://godriveify.com › blog › {effectiveSlug}
            </p>
            <p className="text-sm font-bold text-[#1a0dab] leading-snug mt-0.5 line-clamp-2">
              {previewTitle}
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed mt-1 line-clamp-2">
              {previewDesc}
            </p>
          </div>
        </div>

        {/* Meta Title with Length Bar */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
              Meta Title
            </label>
            <span
              className={`text-[10px] font-bold ${
                metaTitleLen > 60
                  ? 'text-rose-500'
                  : metaTitleLen >= 30
                    ? 'text-emerald-600'
                    : 'text-slate-400'
              }`}
            >
              {metaTitleLen}/60
            </span>
          </div>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-800 focus:ring-1 focus:ring-[#FF7112] outline-none"
            placeholder="Optimized Google title tag..."
            value={post.metaTitle || ''}
            onChange={(e) => onChange({ metaTitle: e.target.value })}
          />
        </div>

        {/* Focus Keywords */}
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
            Focus Keywords (comma separated)
          </label>
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-800 focus:ring-1 focus:ring-[#FF7112] outline-none"
            placeholder="driving school faisalabad, driving test..."
            value={post.focusKeywords || ''}
            onChange={(e) => onChange({ focusKeywords: e.target.value })}
          />
        </div>

        {/* Meta Description with Length Bar */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
              Meta Description
            </label>
            <span
              className={`text-[10px] font-bold ${
                metaDescLen > 160
                  ? 'text-rose-500'
                  : metaDescLen >= 110
                    ? 'text-emerald-600'
                    : 'text-slate-400'
              }`}
            >
              {metaDescLen}/160
            </span>
          </div>
          <textarea
            className="w-full bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-800 focus:ring-1 focus:ring-[#FF7112] outline-none min-h-[76px] resize-none"
            placeholder="Brief compelling summary for Google results..."
            value={post.metaDescription || ''}
            onChange={(e) => onChange({ metaDescription: e.target.value })}
          />
        </div>

        {/* Real-Time SEO Checklist */}
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
            Ranking Checklist
          </p>
          <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
            {analysis.checks.map((chk) => (
              <div
                key={chk.id}
                className={`flex items-start gap-2 p-2 rounded-lg text-[11px] border ${
                  chk.passed
                    ? 'bg-emerald-50/60 border-emerald-200/70 text-emerald-900'
                    : 'bg-slate-50 border-slate-200/70 text-slate-600'
                }`}
              >
                {chk.passed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="font-bold leading-tight">{chk.label}</p>
                  <p className="text-[10px] opacity-75 truncate mt-0.5">
                    {chk.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
