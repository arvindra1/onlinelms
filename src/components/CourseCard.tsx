"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, Clock, Star, Users } from "lucide-react";
import type { Course } from "@/data/lms-data";
import { EASE_SMOOTH } from "./MotionPrimitives";

export function CourseCard({
  course,
  index = 0,
}: {
  course: Course;
  index?: number;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: EASE_SMOOTH }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#122442]/10 bg-white shadow-[0_8px_28px_rgba(18,36,66,0.04)] transition-shadow hover:border-[#0066CC]/25 hover:shadow-[0_18px_42px_rgba(0,102,204,0.1)]"
    >
      {/* Card Top Visual Header */}
      <div
        className="relative flex h-44 flex-col justify-between overflow-hidden p-5"
        style={{ backgroundColor: course.accentBg }}
      >
        {/* Subtle decorative circles */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#0066CC]/[0.07] transition-transform duration-500 group-hover:scale-125" />
        <div className="pointer-events-none absolute bottom-3 right-5 grid grid-cols-4 gap-1.5 opacity-40">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="h-1 w-1 rounded-full bg-[#0066CC]" />
          ))}
        </div>

        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#122442] backdrop-blur-sm">
            {course.category}
          </span>
          {course.badge && (
            <span className="inline-flex items-center rounded-full bg-[#122442] px-2.5 py-1 text-[11px] font-semibold text-white">
              {course.badge}
            </span>
          )}
        </div>

        <div className="relative flex items-end justify-between">
          <span className="rounded-lg bg-white/85 px-2.5 py-1 text-xs font-semibold text-[#122442]">
            {course.level}
          </span>
          <div className="flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-xs font-bold text-[#122442]">
            <Star className="h-3.5 w-3.5 fill-[#F66A06] text-[#F66A06]" />
            <span>{course.rating.toFixed(1)}</span>
            <span className="font-normal text-[#4E5D75]">
              ({course.reviewsCount})
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <Link href={`/courses/${course.slug}`} className="group/title block">
          <h3 className="text-lg font-bold leading-snug text-[#122442] transition-colors group-hover/title:text-[#0066CC]">
            {course.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4E5D75]">
          {course.subtitle}
        </p>

        {/* Meta strip */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#122442]/8 pt-4 text-xs font-medium text-[#4E5D75]">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-[#0066CC]" />
            {course.lessonsCount} lessons
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#0066CC]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#0066CC]" />
            {course.studentsCount}
          </span>
        </div>

        {/* Instructor & CTA */}
        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#122442] text-xs font-bold text-white">
              {course.instructor.initials}
            </div>
            <div>
              <div className="text-xs font-bold text-[#122442]">
                {course.instructor.name}
              </div>
              <div className="text-[11px] font-medium text-[#5B6B84]">
                ₹{course.price}{" "}
                <span className="line-through opacity-60">
                  ₹{course.originalPrice}
                </span>
              </div>
            </div>
          </div>

          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#E8F2FC] px-3.5 text-xs font-bold text-[#0066CC] transition-colors hover:bg-[#0066CC] hover:text-white"
          >
            <span>View</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
