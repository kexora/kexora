import React from 'react';
import { PublishedBlogPost } from '../../data/sonicletNewsData';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface BlogPostRowProps {
  post: PublishedBlogPost;
  onNavigatePath: (path: string) => void;
  headingLevel?: 'h2' | 'h3' | 'h4';
  /**
   * "horizontal" aligns action pills cleanly on the right at md+ (ideal for /news).
   * "compact" keeps actions cleanly stacked inline below highlights (ideal for narrow Home columns).
   */
  layout?: 'horizontal' | 'compact';
}

export const BlogPostRow: React.FC<BlogPostRowProps> = ({
  post,
  onNavigatePath,
  headingLevel = 'h2',
  layout = 'horizontal',
}) => {
  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetPath: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigatePath(targetPath);
  };

  const TitleTag = headingLevel;
  const isHorizontal = layout === 'horizontal';

  return (
    <article
      className={`group py-6 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-2xl hover:bg-black/[0.025] transition-colors flex flex-col ${
        isHorizontal
          ? 'md:flex-row md:items-center md:justify-between gap-5 md:gap-8'
          : 'gap-4'
      }`}
    >
      {/* Left / Main Editorial Content */}
      <div className="min-w-0 flex-1 space-y-2.5">
        {/* Compact Top Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-zinc-500">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-zinc-950 text-white text-[11px] font-bold tracking-tight whitespace-nowrap shrink-0">
            {post.category}
          </span>
          <time
            dateTime={post.publishedDate}
            className="tabular-nums font-medium text-zinc-600 whitespace-nowrap"
          >
            {post.displayDate}
          </time>
          <span aria-hidden="true" className="text-zinc-300">
            ·
          </span>
          <span className="whitespace-nowrap">{post.readTime}</span>
          <span aria-hidden="true" className="text-zinc-300">
            ·
          </span>
          <span className="font-medium text-zinc-700 whitespace-nowrap">
            {post.author}
          </span>
        </div>

        {/* Clickable Title */}
        <TitleTag
          className={`${
            isHorizontal
              ? 'text-xl sm:text-[1.4rem]'
              : 'text-lg sm:text-[1.25rem]'
          } font-extrabold font-[Outfit] tracking-tight leading-[1.24] text-zinc-950`}
        >
          <a
            href={post.path}
            onClick={(e) => handleInternalLink(e, post.path)}
            className="hover:text-zinc-700 hover:underline underline-offset-4 decoration-zinc-400 transition-colors focus-visible:rounded-full"
          >
            {post.title}
          </a>
        </TitleTag>

        {/* Concise 2-Line Informative Summary */}
        <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2 max-w-2xl">
          {post.excerpt}
        </p>

        {/* Inline Highlight Micro-Pills */}
        {post.highlights.length > 0 && (
          <div className="pt-0.5 flex flex-wrap items-center gap-1.5">
            {post.highlights.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-[11px] font-semibold whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Right / Inline Action Pills */}
      <div
        className={`flex flex-wrap items-center gap-2.5 shrink-0 ${
          isHorizontal ? 'md:flex-col md:items-end lg:flex-row lg:items-center' : ''
        }`}
      >
        <a
          href={post.path}
          onClick={(e) => handleInternalLink(e, post.path)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white hover:bg-zinc-800 text-xs sm:text-[13px] font-bold transition-colors whitespace-nowrap shrink-0"
        >
          <span>Read Post</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        {post.externalCta && (
          <a
            href={post.externalCta.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-zinc-950 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 text-xs sm:text-[13px] font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>{post.externalCta.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};
