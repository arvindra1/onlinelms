"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Headphones,
  Play,
  Smile,
  Sparkles,
  Star,
  Video,
} from "lucide-react";
import {
  BLOG_POSTS,
  COURSES,
  HERO_STATS,
  STUDENT_AVATARS,
  TESTIMONIALS,
} from "@/data/lms-data";
import {
  AnimatedCounter,
  BrushSplash,
  DotGrid,
  EASE_SMOOTH,
  FadeInUp,
  FloatingElement,
  StaggerContainer,
  StaggerItem,
  TopLeftCornerBlob,
} from "@/components/MotionPrimitives";
import { TrustedLogos } from "@/components/TrustedLogos";
import { CourseCard } from "@/components/CourseCard";
import { VideoPreviewModal } from "@/components/VideoPreviewModal";

const COURSE_TABS = ["All", "Development", "UI/UX Design", "Data & AI", "Business"] as const;

const LEARNING_PILLARS = [
  {
    id: "lessons",
    title: "Studio-Crisp Interactive Lessons",
    metric: "15 min average lesson",
    description:
      "Every module is distilled into focused visual lessons paired with interactive code sandboxes and downloadable starter templates—zero filler.",
    points: [
      "Synced searchable transcripts and chapter markers",
      "Real-world starter repositories for every track",
      "Offline mobile & desktop study sync",
    ],
  },
  {
    id: "mentors",
    title: "Live Cohort Critiques & 24/7 Support",
    metric: "< 2 hr mentor response",
    description:
      "Submit your weekly capstone milestones and get direct, annotated feedback from practicing staff engineers and design leads.",
    points: [
      "Weekly live office hours across global timezones",
      "Peer review studios that sharpen communication",
      "24/7 live technical & study-coach support",
    ],
  },
  {
    id: "certificates",
    title: "Verified Outcomes & Career Launchpad",
    metric: "84% cohort completion",
    description:
      "Graduate with portfolio-grade case studies, verifiable certificates, and interview preparation tailored to product teams.",
    points: [
      "Cryptographically verifiable completion credentials",
      "Portfolio & GitHub architecture audits",
      "Direct introductions to hiring partner teams",
    ],
  },
];

function StatIcon({ icon }: { icon: "smile" | "award" | "video" | "headset" }) {
  const cls = "h-6 w-6 stroke-[1.8]";
  switch (icon) {
    case "smile":
      return <Smile className={`${cls} text-[#0066CC]`} />;
    case "award":
      return <Award className={`${cls} text-[#F66A06]`} />;
    case "video":
      return <Video className={`${cls} text-[#0066CC]`} />;
    case "headset":
      return <Headphones className={`${cls} text-[#F66A06]`} />;
  }
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<(typeof COURSE_TABS)[number]>("All");
  const [activePillar, setActivePillar] = useState(LEARNING_PILLARS[0]);
  const [previewOpen, setPreviewOpen] = useState(false);

  const visibleCourses =
    activeTab === "All"
      ? COURSES.slice(0, 6)
      : COURSES.filter((c) => c.category === activeTab).slice(0, 6);

  return (
    <div className="relative bg-white">
      <VideoPreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />

      {/* =========================================================
          HERO SECTION (Luminous ice-blue studio canvas + Navy/Blue/Orange accents)
      ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF3FD] via-[#F4F8FF] to-[#DFECFC] pt-24 pb-28 sm:pt-28 sm:pb-32">
        <TopLeftCornerBlob />

        {/* Subtle ambient brand glows */}
        <div
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#0066CC]/[0.07] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[#F66A06]/[0.08] blur-3xl"
          aria-hidden="true"
        />

        {/* Subtle decorative dot grids */}
        <DotGrid
          className="absolute bottom-14 left-6 opacity-75 sm:left-12"
          cols={4}
          rows={5}
        />
        <DotGrid
          className="absolute top-24 right-6 opacity-75 sm:right-12"
          cols={4}
          rows={5}
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy Column */}
            <div className="relative z-10 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_SMOOTH }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0066CC]/15 bg-white/85 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#122442] shadow-xs backdrop-blur-sm"
              >
                <Star className="h-3.5 w-3.5 fill-[#F66A06] text-[#F66A06]" />
                <span>Learn | Build | Grow | Together</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE_SMOOTH }}
                className="text-[38px] font-extrabold leading-[1.12] tracking-tight text-[#122442] sm:text-[50px] lg:text-[54px]"
              >
                Join with your
                <br />
                own{" "}
                <span>
                  <span className="text-[#0066CC]">Edu</span>
                  <span className="text-[#F66A06]">Encrafters</span>
                </span>
                <br />
                Platform
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: EASE_SMOOTH }}
                className="mt-6 max-w-md text-[15.5px] leading-relaxed text-[#4E5D75]"
              >
                Master in-demand software engineering, product design, and
                applied AI through interactive studio lessons, live mentor
                feedback, and real-world capstone projects.
              </motion.p>

              {/* CTA + Avatars Row */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: EASE_SMOOTH }}
                className="mt-9 flex flex-wrap items-center gap-6"
              >
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0066CC] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(0,102,204,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0052A8] active:translate-y-0"
                >
                  <span>Our Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center gap-3.5">
                  <div className="flex -space-x-2.5">
                    {STUDENT_AVATARS.map((student, idx) => (
                      <motion.div
                        key={student.initials}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.3 + idx * 0.06,
                          ease: EASE_SMOOTH,
                        }}
                        title={student.name}
                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold shadow-sm"
                        style={{
                          backgroundColor: student.bg,
                          color: student.lightText ? "#FFFFFF" : "#122442",
                        }}
                      >
                        {student.initials}
                      </motion.div>
                    ))}
                  </div>
                  <span className="text-xl font-bold tracking-tight text-[#122442] tabular-nums">
                    29.5k+
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              {/* Curved dashed arrow from headline toward Play button */}
              <svg
                className="pointer-events-none absolute -left-10 top-6 hidden h-20 w-28 text-[#4D79AA] lg:block"
                viewBox="0 0 120 72"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M6 12C45 10 82 24 106 54"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.75 }}
                  transition={{ duration: 1.1, delay: 0.35, ease: EASE_SMOOTH }}
                />
                <motion.path
                  d="M96 54L107 55L106 43"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.75 }}
                  transition={{ duration: 0.3, delay: 1.25 }}
                />
              </svg>

              {/* Brushstroke splash behind graduate */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: EASE_SMOOTH }}
                className="relative flex w-full max-w-[440px] items-center justify-center"
              >
                <BrushSplash className="absolute inset-0 m-auto h-[96%] w-[96%]" />

                {/* Jumping Graduate Cutout */}
                <motion.div
                  initial={{ opacity: 0, y: 26, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.15, ease: EASE_SMOOTH }}
                  className="relative z-10 w-[290px] sm:w-[330px]"
                >
                  <FloatingElement amplitude={10} duration={4.8}>
                    <Image
                      src="/images/hero-graduate.png"
                      alt="Celebrating graduate jumping in mid-air"
                      width={578}
                      height={885}
                      priority
                      className="h-auto w-full select-none object-contain drop-shadow-[0_24px_30px_rgba(18,36,66,0.16)]"
                    />
                  </FloatingElement>
                </motion.div>

                {/* Floating Glass Play Circle Button */}
                <FloatingElement
                  amplitude={8}
                  duration={3.8}
                  delay={0.4}
                  className="absolute left-4 top-20 z-20 sm:left-6 sm:top-24"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPreviewOpen(true)}
                    aria-label="Play platform tour preview"
                    className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-white/90 bg-white/80 shadow-[0_12px_32px_rgba(0,102,204,0.18)] backdrop-blur-md transition"
                  >
                    <span className="absolute inset-0 rounded-full bg-[#0066CC]/20 animate-ping opacity-40" />
                    <Play className="relative h-5 w-5 fill-[#0066CC] text-[#0066CC] ml-0.5 transition-transform group-hover:scale-110" />
                  </motion.button>
                </FloatingElement>

                {/* Floating Glass Lesson Preview Card */}
                <FloatingElement
                  amplitude={9}
                  duration={4.4}
                  delay={0.8}
                  className="absolute bottom-14 right-0 z-20 sm:right-2"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPreviewOpen(true)}
                    className="flex w-44 flex-col gap-2.5 rounded-2xl border border-white/90 bg-white/75 p-4 text-left shadow-[0_18px_40px_rgba(18,36,66,0.12)] backdrop-blur-md sm:w-48"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F66A06] text-white shadow-xs">
                        <Play className="h-3 w-3 fill-current ml-0.5" />
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#122442]">
                        Tour 01:45
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded-full bg-[#0066CC]/25" />
                      <div className="h-2 w-4/5 rounded-full bg-[#0066CC]/15" />
                      <div className="h-2 w-3/5 rounded-full bg-[#F66A06]/35" />
                    </div>
                  </motion.button>
                </FloatingElement>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FLOATING STATS BAR (Bridges ice-blue hero & white section)
      ========================================================= */}
      <section className="relative z-20 -mt-14 px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_SMOOTH }}
          className="mx-auto max-w-4xl rounded-2xl border border-[#122442]/8 bg-white/95 px-6 py-7 shadow-[0_22px_55px_rgba(18,36,66,0.09)] backdrop-blur-md sm:px-10"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
            {HERO_STATS.map((stat) => {
              const isOrange = stat.icon === "award" || stat.icon === "headset";
              return (
                <div
                  key={stat.id}
                  className="flex items-center gap-3.5 sm:justify-center"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isOrange ? "bg-[#FFF2E8]" : "bg-[#E8F2FC]"
                    }`}
                  >
                    <StatIcon icon={stat.icon} />
                  </div>
                  <div>
                    <div className="text-xl font-extrabold tracking-tight text-[#122442] sm:text-2xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs font-medium text-[#4E5D75]">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          TRUSTED BY SECTION
      ========================================================= */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <FadeInUp className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-tight text-[#122442] sm:text-3xl">
              Trusted By
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#4E5D75]">
              Partnering with innovative engineering organizations, design
              guilds, and accredited academic institutions worldwide.
            </p>
          </FadeInUp>

          <div className="mt-10 border-t border-[#122442]/8 pt-10">
            <TrustedLogos />
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED COURSES SHOWCASE (With Motion layoutId filter tabs)
      ========================================================= */}
      <section className="border-t border-[#122442]/6 bg-[#F7FAFE] py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <FadeInUp>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F2FC] px-3.5 py-1 text-xs font-bold text-[#0066CC]">
                <Sparkles className="h-3.5 w-3.5 text-[#F66A06]" />
                Curated Programs
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#122442] sm:text-4xl">
                Popular Online Courses
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4E5D75]">
                Choose a hands-on track built with industry practitioners and
                learn at a sustainable weekly pace.
              </p>
            </FadeInUp>

            {/* Category filter pills with shared layoutId */}
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#122442]/10 bg-white p-1.5 shadow-xs">
              {COURSE_TABS.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${isSelected
                      ? "text-white"
                      : "text-[#4E5D75] hover:text-[#0066CC]"
                      }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home-course-tab"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0066CC]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleCourses.map((course, idx) => (
                <CourseCard key={course.slug} course={course} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-12 text-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0066CC]/30 bg-white px-6 py-3 text-sm font-bold text-[#0066CC] transition hover:border-[#0066CC] hover:bg-[#0066CC] hover:text-white"
            >
              <span>Explore All {COURSES.length} Courses</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTERACTIVE LEARNING EXPERIENCE SECTION
      ========================================================= */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Image Card */}
            <FadeInUp className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#0066CC]/15 bg-[#E8F2FC] p-3 shadow-[0_24px_55px_rgba(18,36,66,0.08)]">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/about-learning.jpg"
                    alt="Learners collaborating together in an EduEncrafters studio cohort"
                    width={960}
                    height={640}
                    className="h-auto w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating metric badge */}
              <FloatingElement
                amplitude={7}
                duration={4.5}
                className="absolute -bottom-5 right-6 rounded-2xl border border-[#122442]/10 bg-white/95 px-5 py-3.5 shadow-xl backdrop-blur-md"
              >
                <div className="text-xs font-semibold text-[#4E5D75]">
                  Cohort Completion
                </div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-[#122442]">
                    84%
                  </span>
                  <span className="text-xs font-semibold text-[#0066CC]">
                    vs 7% self-paced avg
                  </span>
                </div>
              </FloatingElement>
            </FadeInUp>

            {/* Interactive Pillar Tabs */}
            <div className="lg:col-span-6">
              <FadeInUp>
                <span className="inline-flex items-center rounded-full bg-[#FFF2E8] px-3.5 py-1 text-xs font-bold text-[#F66A06]">
                  Why EduEncrafters
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#122442] sm:text-4xl">
                  Built for deep focus and measurable mastery
                </h2>
              </FadeInUp>

              <div className="mt-8 space-y-3">
                {LEARNING_PILLARS.map((pillar) => {
                  const selected = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar)}
                      className={`w-full rounded-2xl border p-5 text-left transition-all ${selected
                        ? "border-[#0066CC] bg-[#EEF5FD] shadow-sm"
                        : "border-[#122442]/10 bg-white hover:border-[#0066CC]/35"
                        }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-base font-bold text-[#122442]">
                          {pillar.title}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            selected
                              ? "bg-[#0066CC] text-white"
                              : "bg-[#F7FAFE] text-[#122442]"
                          }`}
                        >
                          {pillar.metric}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {selected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2.5 text-sm leading-relaxed text-[#4E5D75]">
                              {pillar.description}
                            </p>
                            <ul className="mt-3.5 space-y-1.5">
                              {pillar.points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-center gap-2 text-xs font-semibold text-[#122442]"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F66A06]" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          TESTIMONIALS
      ========================================================= */}
      <section className="border-t border-[#122442]/6 bg-[#EEF5FD]/65 py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <FadeInUp className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#122442] sm:text-4xl">
              Loved by 21,000+ Happy Learners
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#4E5D75]">
              Hear from engineers, designers, and leaders who leveled up their
              craft inside EduEncrafters cohorts.
            </p>
          </FadeInUp>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.name}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#122442]/8 bg-white p-6 shadow-[0_8px_24px_rgba(18,36,66,0.04)]">
                  <div>
                    <div className="flex gap-1">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#F66A06] text-[#F66A06]"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#2D3E59]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-[#122442]/8 pt-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0066CC] text-xs font-bold text-white">
                      {item.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#122442]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#4E5D75]">{item.role}</div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =========================================================
          LATEST FROM THE BLOG
      ========================================================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <FadeInUp>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#122442]">
                Latest from Our Blog
              </h2>
              <p className="mt-2 text-sm text-[#4E5D75]">
                Essays on learning science, product craft, and modern software
                engineering.
              </p>
            </FadeInUp>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066CC] hover:underline underline-offset-4"
            >
              <span>View all articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <StaggerItem key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#122442]/10 bg-white transition hover:-translate-y-1 hover:border-[#0066CC]/25 hover:shadow-[0_16px_36px_rgba(0,102,204,0.09)]"
                >
                  <div
                    className="flex h-36 flex-col justify-between p-5"
                    style={{ backgroundColor: post.coverBg }}
                  >
                    <span className="w-fit rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#122442]">
                      {post.category}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#122442]/75">
                      {post.readTime}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold leading-snug text-[#122442] transition-colors group-hover:text-[#0066CC]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#4E5D75]">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-5 text-xs text-[#5B6B84]">
                      <span className="font-semibold text-[#122442]">
                        {post.author.name}
                      </span>
                      <span>{post.publishedAt}</span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =========================================================
          BOTTOM CTA BANNER
      ========================================================= */}
      <section className="bg-white pb-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <FadeInUp className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#122442] via-[#15315E] to-[#0055B3] px-8 py-14 text-center shadow-[0_24px_60px_rgba(18,36,66,0.2)] sm:px-14">
            <DotGrid className="absolute left-6 top-6 opacity-35" cols={4} rows={4} />
            <DotGrid className="absolute bottom-6 right-6 opacity-35" cols={4} rows={4} />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to start learning with your cohort?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D6E6FA] sm:text-base">
                Create your free learner profile today and unlock the first two
                interactive studio lessons in any track.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F66A06] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(246,106,6,0.35)] transition hover:-translate-y-0.5 hover:bg-[#DF5C00]"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Browse Curriculum
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
