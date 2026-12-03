"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { COURSES } from "@/data/lms-data";
import { CourseCard } from "@/components/CourseCard";
import { DotGrid, EASE_SMOOTH, TopLeftCornerBlob } from "@/components/MotionPrimitives";

const CATEGORIES = [
  "All",
  "Development",
  "UI/UX Design",
  "Data & AI",
  "Business",
  "Cloud & DevOps",
] as const;

const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"] as const;

export function CoursesCatalogClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const matchedCat = CATEGORIES.find((c) => c === initialCat) ?? "All";

  const [category, setCategory] = useState<string>(matchedCat);
  const [level, setLevel] = useState<string>("All Levels");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"popular" | "rating" | "price-asc">("popular");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COURSES.filter((course) => {
      const catOk = category === "All" || course.category === category;
      const lvlOk = level === "All Levels" || course.level === level;
      const qOk =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q);
      return catOk && lvlOk && qOk;
    });

    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    return [...list].sort((a, b) => b.reviewsCount - a.reviewsCount);
  }, [category, level, query, sortBy]);

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF3FD] via-[#F4F8FF] to-[#DFECFC] pt-32 pb-16">
        <TopLeftCornerBlob className="opacity-95" />
        <DotGrid className="absolute right-8 top-24 opacity-75" cols={4} rows={4} />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_SMOOTH }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center rounded-full border border-[#0066CC]/15 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#0066CC]">
              218+ Curated Modules • Cohort &amp; Self-Paced
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#122442] sm:text-5xl">
              Explore Our Courses
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#4E5D75]">
              Build practical mastery across engineering, product design,
              applied AI, and growth leadership—with live mentor support.
            </p>
          </motion.div>

          {/* Search & Filter Toolbar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_SMOOTH }}
            className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#122442]/10 bg-white/95 p-4 shadow-[0_14px_38px_rgba(18,36,66,0.08)] backdrop-blur-md lg:flex-row lg:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B84]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, skills, or instructors..."
                className="w-full rounded-xl border border-[#122442]/15 bg-[#F7FAFE] py-2.5 pl-10 pr-9 text-sm text-[#122442] placeholder:text-[#7E8CA3] focus:border-[#0066CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066CC]/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B6B84] hover:text-[#122442]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4E5D75]">
                <SlidersHorizontal className="h-4 w-4 text-[#0066CC]" />
                <span>Level:</span>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="rounded-lg border border-[#122442]/15 bg-white px-3 py-2 text-xs font-semibold text-[#122442] focus:border-[#0066CC] focus:outline-none"
                >
                  {LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "popular" | "rating" | "price-asc")
                }
                aria-label="Sort courses"
                className="rounded-lg border border-[#122442]/15 bg-white px-3 py-2 text-xs font-semibold text-[#122442] focus:border-[#0066CC] focus:outline-none"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
              </select>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Pills & Results */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "text-white"
                      : "bg-[#E8F2FC] text-[#122442] hover:bg-[#D9E9FB]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="courses-page-cat"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0066CC]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-semibold text-[#4E5D75]">
            Showing {filtered.length} of {COURSES.length} courses
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-[#122442]/10 bg-[#F7FAFE] p-12 text-center">
            <h3 className="text-lg font-bold text-[#122442]">
              No matching courses found
            </h3>
            <p className="mt-2 text-sm text-[#4E5D75]">
              Try clearing your search filter or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setLevel("All Levels");
                setQuery("");
              }}
              className="mt-5 rounded-lg bg-[#0066CC] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0052A8]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((course, idx) => (
                <CourseCard key={course.slug} course={course} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
}
