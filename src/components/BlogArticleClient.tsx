"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import type { BlogPost } from "@/data/lms-data";
import { EASE_SMOOTH, FadeInUp } from "@/components/MotionPrimitives";

export function BlogArticleClient({
  post,
  related,
}: {
  post: BlogPost;
  related: BlogPost[];
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="bg-white">
      {/* Motion scroll-linked reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-20 z-30 h-1 origin-left bg-[#1B1E23]"
      />

      {/* Article Header */}
      <section className="bg-gradient-to-br from-[#FDF0C4] via-[#FEF3CC] to-[#FCECB8] pt-32 pb-14">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B1E23]/80 hover:text-[#1B1E23]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Blog</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
          >
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold text-[#1B1E23]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#4C5058]">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
              <span className="text-xs text-[#5D6169]">
                {post.publishedAt}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#1B1E23] sm:text-4xl lg:text-[44px]">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4C5058] sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1B1E23] text-xs font-bold text-[#FDF0C4]">
                {post.author.initials}
              </div>
              <div>
                <div className="text-sm font-bold text-[#1B1E23]">
                  {post.author.name}
                </div>
                <div className="text-xs text-[#5D6169]">
                  {post.author.role}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Body Prose */}
      <article className="mx-auto max-w-3xl px-6 py-14">
        <div className="space-y-10">
          {post.sections.map((section) => (
            <FadeInUp key={section.heading}>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#1B1E23]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-[1.8] text-[#3D4149]">
                {section.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </FadeInUp>
          ))}

          {/* Key Takeaways Box */}
          <FadeInUp className="rounded-2xl border border-[#1B1E23]/10 bg-[#FDF0C4]/55 p-6 sm:p-8">
            <h3 className="text-base font-extrabold uppercase tracking-wider text-[#1B1E23]">
              Key Takeaways
            </h3>
            <ul className="mt-4 space-y-3">
              {post.takeaways.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#1B1E23]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeInUp>
        </div>

        {/* Related Posts */}
        <div className="mt-16 border-t border-[#1B1E23]/10 pt-12">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-[#1B1E23]">
              Continue Reading
            </h3>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#1B1E23] hover:underline"
            >
              All articles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-2xl border border-[#1B1E23]/10 bg-[#FFFDF7] p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-xs font-bold text-[#5D6169]">
                  {item.category} • {item.readTime}
                </span>
                <h4 className="mt-2 text-base font-bold text-[#1B1E23]">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
