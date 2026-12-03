import React from 'react';
import Link from 'next/link';
import type { BlogPost } from '@prisma/client';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { estimateReadingTime, formatBlogDate } from '../lib/blog';
import { BlogContent } from './BlogContent';

const FALLBACK_IMAGE = '/destinations/italy-hero.jpg';

interface BlogPostPageProps {
  post: BlogPost;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post }) => {
  const cover = post.coverImage || FALLBACK_IMAGE;

  return (
    <div className="bg-[#ededed] pt-[60px] sm:pt-[84px]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#3a3a3a] pt-20 pb-24 sm:pt-24 sm:pb-32">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={cover}
            alt=""
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2f2f2f]/95 via-[#2f2f2f]/75 to-[#2f2f2f]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3a3a3a] via-transparent to-black/25" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-stone-300 transition-colors hover:text-[#ffd166]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              The Journal
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#fba500]">
              <span>{post.category}</span>
              <span className="h-3 w-px bg-white/25" aria-hidden="true" />
              <span className="text-stone-300">{formatBlogDate(post.publishedAt ?? post.createdAt)}</span>
              <span className="h-3 w-px bg-white/25" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-stone-300">
                <Clock3 className="h-3 w-3" />
                {estimateReadingTime(post.content)} min read
              </span>
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <p className="mt-6 max-w-2xl text-sm font-light leading-[1.9] text-stone-200 sm:text-base">
              {post.excerpt}
            </p>

            <p className="mt-7 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-stone-400">
              Words by {post.author}
            </p>
          </div>
        </div>
      </section>

      {/* Article */}
      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-[#fba500]/5 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <article>
            <BlogContent content={post.content} />
          </article>

          <div className="mt-14 border-t border-stone-200 pt-8">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e69500]">
              Written by
            </p>
            <p className="mt-2 font-serif text-2xl text-[#081726]">{post.author}</p>
            <p className="mt-2 text-sm font-light leading-relaxed text-stone-500">
              Part of the Beyond Forever Earth editorial team, designing private journeys
              around the world.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-none bg-[#3f3f3f] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#fba500]">
                Inspired by this story?
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-tight tracking-tight sm:text-3xl">
                Let us plan <span className="italic text-[#ffd166]">your journey.</span>
              </h2>
            </div>
            <Link
              href="/enquiry"
              className="inline-flex shrink-0 items-center gap-2 rounded-none bg-[#fba500] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#081726] transition-colors hover:bg-[#e69500]"
            >
              <span>Start planning</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e69500] transition-colors hover:text-[#081726]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all stories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
