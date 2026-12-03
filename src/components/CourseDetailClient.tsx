"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Play,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import type { Course } from "@/data/lms-data";
import { EASE_SMOOTH, FadeInUp } from "@/components/MotionPrimitives";

export function CourseDetailClient({
  course,
  relatedCourses,
}: {
  course: Course;
  relatedCourses: Course[];
}) {
  const [openModule, setOpenModule] = useState<number>(0);
  const [enrolled, setEnrolled] = useState(false);

  return (
    <div className="bg-white">
      {/* Top Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF0C4] via-[#FEF3CC] to-[#FCECB8] pt-28 pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B1E23]/80 transition hover:text-[#1B1E23]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Courses</span>
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Course Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              className="lg:col-span-8"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold text-[#1B1E23]">
                  {course.category}
                </span>
                <span className="rounded-full bg-[#1B1E23] px-3 py-1 text-xs font-semibold text-[#FDF0C4]">
                  {course.level}
                </span>
                {course.badge && (
                  <span className="rounded-full border border-[#1B1E23]/20 bg-white/60 px-3 py-1 text-xs font-semibold text-[#1B1E23]">
                    {course.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1B1E23] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                {course.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4C5058]">
                {course.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium text-[#1B1E23]">
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <Star className="h-4 w-4 fill-[#E39D1E] text-[#E39D1E]" />
                  {course.rating.toFixed(1)} ({course.reviewsCount} reviews)
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#4C5058]">
                  <Users className="h-4 w-4 text-[#1B1E23]" />
                  {course.studentsCount} enrolled
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#4C5058]">
                  <Clock className="h-4 w-4 text-[#1B1E23]" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#4C5058]">
                  <BookOpen className="h-4 w-4 text-[#1B1E23]" />
                  {course.lessonsCount} lessons
                </span>
              </div>

              {/* Instructor pill */}
              <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-[#1B1E23]/10 bg-white/75 px-4 py-3 backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B1E23] text-xs font-bold text-[#FDF0C4]">
                  {course.instructor.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1B1E23]">
                    {course.instructor.name}
                  </div>
                  <div className="text-xs text-[#5D6169]">
                    {course.instructor.role}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enrollment Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_SMOOTH }}
              className="rounded-3xl border border-[#1B1E23]/12 bg-white p-6 shadow-[0_24px_55px_rgba(27,30,35,0.1)] lg:col-span-4"
            >
              <div className="flex items-baseline justify-between">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold text-[#1B1E23]">
                    ${course.price}
                  </span>
                  <span className="text-sm text-[#8E929B] line-through">
                    ${course.originalPrice}
                  </span>
                </div>
                <span className="rounded-full bg-[#FDF0C4] px-2.5 py-1 text-xs font-bold text-[#1B1E23]">
                  Save{" "}
                  {Math.round(
                    ((course.originalPrice - course.price) /
                      course.originalPrice) *
                      100
                  )}
                  %
                </span>
              </div>

              <p className="mt-2 text-xs text-[#5D6169]">
                Full lifetime access + next live cohort seat included.
              </p>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => setEnrolled(true)}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition ${
                  enrolled
                    ? "bg-emerald-700 text-white"
                    : "bg-[#1B1E23] text-white hover:bg-[#2F343D]"
                }`}
              >
                {enrolled ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Enrolled! Seat Reserved</span>
                  </>
                ) : (
                  <span>Enroll in This Course</span>
                )}
              </motion.button>

              {enrolled && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 rounded-xl bg-[#FDF0C4]/70 p-3 text-xs font-medium text-[#1B1E23]"
                >
                  Welcome aboard! Check your{" "}
                  <Link href="/login" className="font-bold underline">
                    student portal
                  </Link>{" "}
                  to start Module 1 right away.
                </motion.p>
              )}

              <ul className="mt-6 space-y-3 border-t border-[#1B1E23]/10 pt-5 text-xs font-medium text-[#4C5058]">
                <li className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-[#1B1E23]" />
                  <span>Verified completion certificate</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#1B1E23]" />
                  <span>30-day unconditional tuition guarantee</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Play className="h-4 w-4 text-[#1B1E23]" />
                  <span>24/7 mentor Q&amp;A and code reviews</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content: Highlights + Interactive Syllabus */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-12">
            <FadeInUp>
              <h2 className="text-2xl font-extrabold text-[#1B1E23]">
                About This Course
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5D6169]">
                {course.description}
              </p>
            </FadeInUp>

            <FadeInUp className="rounded-2xl border border-[#1B1E23]/10 bg-[#FFFDF7] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#1B1E23]">
                What You Will Master
              </h3>
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {course.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B1E23]" />
                    <span className="text-sm leading-relaxed text-[#4C5058]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </FadeInUp>

            {/* Interactive Motion Accordion Syllabus */}
            <FadeInUp>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-extrabold text-[#1B1E23]">
                  Course Curriculum
                </h2>
                <span className="text-xs font-semibold text-[#5D6169]">
                  {course.syllabus.length} modules • {course.duration}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {course.syllabus.map((mod, idx) => {
                  const isOpen = openModule === idx;
                  return (
                    <div
                      key={mod.title}
                      className="overflow-hidden rounded-2xl border border-[#1B1E23]/12 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenModule(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#FDF0C4]/30"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#1B1E23]">
                            {mod.title}
                          </div>
                          <div className="mt-0.5 text-xs text-[#636770]">
                            {mod.lessons.length} lessons • {mod.duration}
                          </div>
                        </div>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="text-[#1B1E23]"
                        >
                          <ChevronDown className="h-5 w-5" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                            className="border-t border-[#1B1E23]/8 bg-[#FFFDF7]"
                          >
                            <ul className="divide-y divide-[#1B1E23]/6 px-5">
                              {mod.lessons.map((lesson) => (
                                <li
                                  key={lesson.title}
                                  className="flex items-center justify-between gap-4 py-3.5 text-sm"
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FDF0C4] text-[#1B1E23]">
                                      <Play className="h-3 w-3 fill-current ml-0.5" />
                                    </span>
                                    <span className="font-medium text-[#1B1E23]">
                                      {lesson.title}
                                    </span>
                                    {lesson.preview && (
                                      <span className="rounded-full bg-[#1B1E23]/8 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1B1E23]">
                                        Free Preview
                                      </span>
                                    )}
                                  </div>
                                  <span className="font-mono text-xs text-[#636770]">
                                    {lesson.duration}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </FadeInUp>
          </div>

          {/* Sidebar: Instructor + Related */}
          <div className="space-y-6 lg:col-span-4">
            <FadeInUp className="rounded-2xl border border-[#1B1E23]/10 bg-[#FDF0C4]/45 p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1B1E23]">
                Meet Your Instructor
              </h3>
              <div className="mt-4 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B1E23] text-sm font-bold text-[#FDF0C4]">
                  {course.instructor.initials}
                </div>
                <div>
                  <div className="font-bold text-[#1B1E23]">
                    {course.instructor.name}
                  </div>
                  <div className="text-xs text-[#5D6169]">
                    {course.instructor.role}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#4C5058]">
                {course.instructor.bio}
              </p>
            </FadeInUp>

            <FadeInUp className="rounded-2xl border border-[#1B1E23]/10 bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#1B1E23]">
                Related Courses
              </h3>
              <div className="mt-4 space-y-3">
                {relatedCourses.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/courses/${rel.slug}`}
                    className="block rounded-xl border border-[#1B1E23]/8 p-3.5 transition hover:border-[#1B1E23]/30 hover:bg-[#FDF0C4]/30"
                  >
                    <div className="text-xs font-semibold text-[#5D6169]">
                      {rel.category} • {rel.level}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#1B1E23]">
                      {rel.title}
                    </div>
                  </Link>
                ))}
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  );
}
