"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Compass, Globe2, HeartHandshake, Sparkles } from "lucide-react";
import { HERO_STATS, TEAM_MEMBERS } from "@/data/lms-data";
import {
  AnimatedCounter,
  DotGrid,
  EASE_SMOOTH,
  FadeInUp,
  StaggerContainer,
  StaggerItem,
  TopLeftCornerBlob,
} from "@/components/MotionPrimitives";
import { TrustedLogos } from "@/components/TrustedLogos";

const VALUES = [
  {
    icon: Compass,
    title: "Craft Over Shortcuts",
    description:
      "Every lesson is authored by practitioners who build production systems daily, prioritizing deep mental models over copy-paste tricks.",
  },
  {
    icon: HeartHandshake,
    title: "Human Mentorship at Scale",
    description:
      "We pair structured self-paced study with 24/7 live mentor support and small-group feedback studios so no learner falls behind.",
  },
  {
    icon: Globe2,
    title: "Accessible Worldwide",
    description:
      "With asynchronous feedback loops and global cohort hours, learners across 95+ countries collaborate effortlessly.",
  },
  {
    icon: Sparkles,
    title: "Outcome-Driven Curricula",
    description:
      "Instead of multiple-choice quizzes, learners ship portfolio-grade capstones evaluated against real industry rubrics.",
  },
];

const MILESTONES = [
  {
    year: "2022",
    title: "Founded in Studio Cohorts",
    detail:
      "Launched our first 40-person Full-Stack & Design Systems cohort with an 88% graduation rate.",
  },
  {
    year: "2024",
    title: "100+ Courses & 24/7 Mentor Desk",
    detail:
      "Expanded across Data, Applied AI, and Cloud tracks with round-the-clock live mentor coverage.",
  },
  {
    year: "2026",
    title: "29.5k+ Global Community",
    detail:
      "Recognized with 72+ international EdTech design & learning excellence awards across 95 countries.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF0C4] via-[#FEF4D0] to-[#FCECB8] pt-32 pb-20">
        <TopLeftCornerBlob className="opacity-90" />
        <DotGrid className="absolute right-8 top-24 opacity-70" cols={4} rows={5} />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_SMOOTH }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center rounded-full bg-white/85 px-3.5 py-1 text-xs font-bold text-[#1B1E23]">
                About EduEncrafters
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.15] tracking-tight text-[#1B1E23] sm:text-5xl">
                Reimagining online education around real momentum
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#5D6169]">
                EduEncrafters started with a simple conviction: great online
                learning should feel like joining a creative studio—warm,
                collaborative, structured, and deeply practical.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B1E23] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2F343D]"
                >
                  <span>Browse Courses</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center rounded-lg border border-[#1B1E23]/35 bg-white/75 px-6 py-3.5 text-sm font-semibold text-[#1B1E23] transition hover:bg-white"
                >
                  Join Free Cohort
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_SMOOTH }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl border border-[#1B1E23]/10 bg-white p-3 shadow-[0_24px_55px_rgba(27,30,35,0.09)]">
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src="/images/about-learning.jpg"
                    alt="EduEncrafters instructors and learners collaborating"
                    width={960}
                    height={640}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="relative z-10 -mt-10 px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-[#1B1E23]/8 bg-white px-6 py-8 shadow-[0_20px_50px_rgba(27,30,35,0.07)] sm:px-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-3xl font-extrabold text-[#1B1E23]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs font-semibold text-[#5D6169]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <FadeInUp className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1B1E23]">
            Principles That Guide Every Course
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5D6169]">
            We obsess over pedagogical clarity, thoughtful interface design, and
            real-world portfolio impact.
          </p>
        </FadeInUp>

        <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <StaggerItem key={val.title}>
                <div className="flex h-full flex-col rounded-2xl border border-[#1B1E23]/10 bg-[#FFFDF7] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF0C4] text-[#1B1E23]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#1B1E23]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5D6169]">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Timeline */}
      <section className="border-y border-[#1B1E23]/8 bg-[#FDF0C4]/35 py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <FadeInUp>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1B1E23]">
              Our Journey So Far
            </h2>
          </FadeInUp>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
            {MILESTONES.map((ms) => (
              <StaggerItem key={ms.year}>
                <div className="h-full rounded-2xl border border-[#1B1E23]/10 bg-white p-6">
                  <span className="inline-block rounded-full bg-[#1B1E23] px-3 py-1 font-mono text-xs font-bold text-[#FDF0C4]">
                    {ms.year}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#1B1E23]">
                    {ms.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5D6169]">
                    {ms.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Mentors & Faculty */}
      <section id="mentors" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <FadeInUp className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1B1E23]">
              Meet Our Faculty &amp; Mentors
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#5D6169]">
              Practicing engineers, designers, and researchers dedicated to
              guiding your next career leap.
            </p>
          </div>
        </FadeInUp>

        <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <StaggerItem key={member.name}>
              <motion.div
                whileHover={{ y: -5 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#1B1E23]/10 bg-white shadow-xs"
              >
                <div
                  className="flex h-28 items-center justify-center"
                  style={{ backgroundColor: member.accentBg }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1B1E23] text-lg font-extrabold text-[#FDF0C4] shadow-md">
                    {member.initials}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 text-center">
                  <h3 className="text-base font-bold text-[#1B1E23]">
                    {member.name}
                  </h3>
                  <div className="mt-0.5 text-xs font-semibold text-[#636770]">
                    {member.role}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5D6169]">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Partners */}
      <section className="border-t border-[#1B1E23]/8 bg-white py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="mb-8 text-center text-xs font-bold uppercase tracking-widest text-[#636770]">
            Accredited &amp; Recognized Worldwide
          </p>
          <TrustedLogos />
        </div>
      </section>
    </div>
  );
}
