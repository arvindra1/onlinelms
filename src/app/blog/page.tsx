"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Clock, Search, Sparkles } from "lucide-react";
import { BLOG_POSTS } from "@/data/lms-data";
import { DotGrid, EASE_SMOOTH, TopLeftCornerBlob } from "@/components/MotionPrimitives";

const BLOG_CATEGORIES = [
  "All",
  "Learning Science",
  "Product Design",
  "Engineering",
  "Career Growth",
] as const;

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catOk =
        selectedCategory === "All" || post.category === selectedCategory;
      const qOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, search]);

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF0C4] via-[#FEF4D0] to-[#FCECB8] pt-32 pb-16">
        <TopLeftCornerBlob className="opacity-90" />
        <DotGrid className="absolute right-8 top-24 opacity-70" cols={4} rows={4} />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold text-[#1B1E23]">
              <Sparkles className="h-3.5 w-3.5" />
              EduEncrafters Journal
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B1E23] sm:text-5xl">
              Ideas on Modern Learning &amp; Craft
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5D6169]">
              Deep dives from our instructors and curriculum researchers on
              software architecture, UI systems, and career growth.
            </p>
          </motion.div>

          {/* Featured Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_SMOOTH }}
            className="mt-10 overflow-hidden rounded-3xl border border-[#1B1E23]/10 bg-white shadow-[0_22px_50px_rgba(27,30,35,0.08)]"
          >
            <div className="grid lg:grid-cols-12">
              <div
                className="flex flex-col justify-between p-8 lg:col-span-5"
                style={{ backgroundColor: featuredPost.coverBg }}
              >
                <span className="w-fit rounded-full bg-[#1B1E23] px-3 py-1 text-xs font-bold text-[#FDF0C4]">
                  Featured Essay
                </span>
                <div className="mt-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1B1E23]/70">
                    {featuredPost.category}
                  </div>
                  <div className="mt-1 font-mono text-xs text-[#1B1E23]/80">
                    {featuredPost.publishedAt} • {featuredPost.readTime}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between p-8 lg:col-span-7">
                <div>
                  <h2 className="text-2xl font-extrabold leading-snug text-[#1B1E23] sm:text-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5D6169] sm:text-base">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1B1E23]/8 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B1E23] text-xs font-bold text-[#FDF0C4]">
                      {featuredPost.author.initials}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1B1E23]">
                        {featuredPost.author.name}
                      </div>
                      <div className="text-[11px] text-[#636770]">
                        {featuredPost.author.role}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1B1E23] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#2F343D]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter & Article Grid */}
      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${active
                    ? "text-white"
                    : "bg-[#FDF0C4]/50 text-[#1B1E23] hover:bg-[#FDF0C4]"
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-cat-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1B1E23]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D717A]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-[#1B1E23]/15 bg-[#FFFDF7] py-2.5 pl-10 pr-4 text-sm text-[#1B1E23] placeholder:text-[#8E929B] focus:border-[#1B1E23] focus:outline-none"
            />
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, idx) => (
              <motion.article
                layout
                key={post.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: EASE_SMOOTH,
                }}
                whileHover={{ y: -5 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1B1E23]/10 bg-white shadow-[0_8px_24px_rgba(27,30,35,0.04)] transition-shadow hover:shadow-[0_18px_40px_rgba(27,30,35,0.08)]"
              >
                <div
                  className="flex h-36 flex-col justify-between p-5"
                  style={{ backgroundColor: post.coverBg }}
                >
                  <span className="w-fit rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#1B1E23]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#1B1E23]/75">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-lg font-bold leading-snug text-[#1B1E23] transition-colors group-hover:text-[#4C5058]">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5D6169]">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-[#1B1E23]/8 pt-4 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B1E23] text-[10px] font-bold text-[#FDF0C4]">
                        {post.author.initials}
                      </span>
                      <span className="font-semibold text-[#1B1E23]">
                        {post.author.name}
                      </span>
                    </div>
                    <span className="text-[#6D717A]">{post.publishedAt}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
