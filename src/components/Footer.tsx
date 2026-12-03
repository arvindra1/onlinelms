"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { Logo } from "./Logo";
import { BottomRightCornerBlob } from "./MotionPrimitives";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#1B1E23]/10 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5D6169]">
              Empowering ambitious learners and teams with cohort-led courses,
              hands-on projects, and 24/7 mentor guidance.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FDF0C4]/80 px-3.5 py-1.5 text-xs font-semibold text-[#1B1E23]">
              <span className="h-2 w-2 rounded-full bg-[#1B1E23]" />
              29,500+ active learners worldwide
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B1E23]">
                Platform
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5D6169]">
                <li>
                  <Link href="/courses" className="hover:text-[#1B1E23] transition">
                    All Courses
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-[#1B1E23] transition">
                    Editorial Blog
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#1B1E23] transition">
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B1E23]">
                Tracks
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5D6169]">
                <li>
                  <Link
                    href="/courses?category=Development"
                    className="hover:text-[#1B1E23] transition"
                  >
                    Development
                  </Link>
                </li>
                <li>
                  <Link
                    href="/courses?category=UI%2FUX+Design"
                    className="hover:text-[#1B1E23] transition"
                  >
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/courses?category=Data+%26+AI"
                    className="hover:text-[#1B1E23] transition"
                  >
                    Data &amp; AI
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B1E23]">
                Account
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5D6169]">
                <li>
                  <Link href="/login" className="hover:text-[#1B1E23] transition">
                    Student Login
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-[#1B1E23] transition">
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link href="/about#mentors" className="hover:text-[#1B1E23] transition">
                    Meet Mentors
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter column */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B1E23]">
              Weekly Study Digest
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#5D6169]">
              New cohort dates, free workshops, and design &amp; engineering essays
              delivered every Tuesday.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="you@domain.com"
                className="w-full rounded-lg border border-[#1B1E23]/20 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#1B1E23] placeholder:text-[#8E929B] focus:border-[#1B1E23] focus:outline-none"
              />
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1B1E23] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2F343D]"
              >
                {subscribed ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Joined</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </motion.button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs font-medium text-[#1B1E23]">
                Thanks for subscribing! Check your inbox for this week&apos;s edition.
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1B1E23]/10 pt-8 text-xs text-[#6D717A] sm:flex-row sm:items-center">
          <p>© 2026 EduEncrafters Education Inc. All rights reserved.</p>
          <div className="flex gap-6 pr-16">
            <Link href="/about" className="hover:text-[#1B1E23] transition">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-[#1B1E23] transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Signature bottom-right organic dark corner shape */}
      <BottomRightCornerBlob />
    </footer>
  );
}
