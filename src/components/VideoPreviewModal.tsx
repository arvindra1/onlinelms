"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Play, Sparkles, X, ArrowRight } from "lucide-react";
import { EASE_SMOOTH } from "./MotionPrimitives";

const PREVIEW_CHAPTERS = [
  {
    id: "studio",
    title: "01. Studio-Grade Interactive Lessons",
    duration: "02:14",
    summary:
      "Concise, distraction-free walkthroughs with live code sandboxes, synced transcripts, and instant bookmarking.",
    highlights: [
      "4K crisp studio lectures under 15 minutes",
      "Built-in interactive quizzes & checkpoints",
      "Downloadable starter kits & Figma specs",
    ],
  },
  {
    id: "cohorts",
    title: "02. Live Mentor Critiques & Cohorts",
    duration: "01:48",
    summary:
      "Never get stuck on a concept. Submit capstone milestones and receive annotated feedback from practicing leads.",
    highlights: [
      "Weekly office hours across 3 global timezones",
      "Line-by-line code & portfolio reviews",
      "Peer study rooms with 24/7 mentor support",
    ],
  },
  {
    id: "career",
    title: "03. Verified Certificates & Career Outcomes",
    duration: "01:35",
    summary:
      "Graduate with a verifiable credential, polished portfolio case studies, and direct partner hiring introductions.",
    highlights: [
      "Cryptographically verified completion badges",
      "Mock interviews with industry hiring managers",
      "Lifetime access to curriculum updates",
    ],
  },
];

export function VideoPreviewModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [activeChapter, setActiveChapter] = useState(PREVIEW_CHAPTERS[0]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#122442]/55 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.32, ease: EASE_SMOOTH }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#122442]/10 bg-white shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[#122442]/10 bg-[#EEF5FD] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0066CC] text-white">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5D75]">
                    Platform Tour
                  </p>
                  <h3 className="text-base font-bold text-[#122442]">
                    Inside the EduEncrafters Learning Studio
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#122442]/15 bg-white/90 text-[#122442] transition hover:bg-[#122442] hover:text-white"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Simulated interactive player screen */}
            <div className="p-6">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#122442] to-[#0E3166] p-6 text-white">
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[#93C5FD]">
                    <Sparkles className="h-3.5 w-3.5 text-[#F66A06]" />
                    Interactive Preview
                  </span>
                  <span className="font-mono">{activeChapter.duration}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-5"
                  >
                    <h4 className="text-xl font-bold text-white">
                      {activeChapter.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {activeChapter.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {activeChapter.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-[#E0EEFF]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F66A06]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                {/* Animated progress bar */}
                <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    key={activeChapter.id}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#3B95F7] to-[#F66A06]"
                  />
                </div>
              </div>

              {/* Chapter selector */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {PREVIEW_CHAPTERS.map((chapter) => {
                  const selected = chapter.id === activeChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveChapter(chapter)}
                      className={`rounded-xl border p-3 text-left transition ${selected
                        ? "border-[#0066CC] bg-[#E8F2FC] text-[#122442]"
                        : "border-[#122442]/10 bg-white text-[#4E5D75] hover:border-[#0066CC]/40"
                        }`}
                    >
                      <div className="text-xs font-bold text-[#122442] line-clamp-1">
                        {chapter.title}
                      </div>
                      <div className="mt-1 font-mono text-[11px] opacity-75">
                        {chapter.duration}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#122442]/10 pt-4">
                <p className="text-xs text-[#4E5D75]">
                  Start any course free with 2 preview lessons included.
                </p>
                <Link
                  href="/courses"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0066CC] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0052A8]"
                >
                  Explore All Courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
