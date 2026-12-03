"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { STUDENT_AVATARS } from "@/data/lms-data";
import { DotGrid, EASE_SMOOTH, TopLeftCornerBlob } from "@/components/MotionPrimitives";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-[#EAF3FD] via-[#F4F8FF] to-[#DFECFC] pt-32 pb-20">
      <TopLeftCornerBlob className="opacity-95" />
      <DotGrid className="absolute bottom-14 left-10 opacity-75" cols={4} rows={5} />
      <DotGrid className="absolute right-10 top-24 opacity-75" cols={4} rows={5} />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#122442]/10 bg-white shadow-[0_28px_65px_rgba(18,36,66,0.12)] lg:grid-cols-12">
          {/* Left Brand Panel */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#122442] via-[#15315E] to-[#0055B3] p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full bg-[#F66A06] px-3 py-1 text-xs font-bold text-white">
                Student Portal
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white">
                Welcome back to EduEncrafters
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#D6E6FA]">
                Pick up right where you left off—resume your interactive studio
                lessons, view mentor critiques, and track your cohort goals.
              </p>
            </div>

            <div className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {STUDENT_AVATARS.map((s) => (
                    <div
                      key={s.initials}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#15315E] text-[10px] font-bold"
                      style={{
                        backgroundColor: s.bg,
                        color: s.lightText ? "#FFFFFF" : "#122442",
                      }}
                    >
                      {s.initials}
                    </div>
                  ))}
                </div>
                <div className="text-xs font-semibold text-white">
                  29.5k+ learners active today
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="p-8 sm:p-10 lg:col-span-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-10 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#122442]">
                  Signed in successfully
                </h2>
                <p className="mt-2 max-w-sm text-sm text-[#4E5D75]">
                  Welcome back, <span className="font-semibold text-[#122442]">{email}</span>. Your
                  dashboard and enrolled courses are ready.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0066CC] px-5 py-3 text-sm font-bold text-white hover:bg-[#0052A8]"
                  >
                    <span>Go to My Courses</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-xl border border-[#122442]/20 px-4 py-3 text-sm font-semibold text-[#122442] hover:bg-[#EEF5FD]"
                  >
                    Switch Account
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-[#122442]">
                  Sign in to your account
                </h2>
                <p className="mt-1.5 text-sm text-[#4E5D75]">
                  New to EduEncrafters?{" "}
                  <Link
                    href="/register"
                    className="font-bold text-[#0066CC] underline underline-offset-4"
                  >
                    Create a free account
                  </Link>
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#122442]"
                    >
                      Email Address
                    </label>
                    <div className="relative mt-2">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B84]" />
                      <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full rounded-xl border border-[#122442]/15 bg-[#F7FAFE] py-3 pl-10 pr-4 text-sm text-[#122442] placeholder:text-[#7E8CA3] focus:border-[#0066CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066CC]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-bold uppercase tracking-wider text-[#122442]"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setEmail("demo@EduEncrafters.edu")}
                        className="text-xs font-semibold text-[#0066CC] hover:text-[#0052A8]"
                      >
                        Fill demo email
                      </button>
                    </div>
                    <div className="relative mt-2">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B84]" />
                      <input
                        id="login-password"
                        type={showPass ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-[#122442]/15 bg-[#F7FAFE] py-3 pl-10 pr-11 text-sm text-[#122442] placeholder:text-[#7E8CA3] focus:border-[#0066CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066CC]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((p) => !p)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5B6B84] hover:text-[#122442]"
                        aria-label={showPass ? "Hide password" : "Show password"}
                      >
                        {showPass ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[#3E4F69]">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="h-4 w-4 rounded border-[#122442]/30 accent-[#0066CC]"
                      />
                      Keep me signed in
                    </label>
                    <span className="font-semibold text-[#4E5D75]">
                      24/7 Support available
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0066CC] py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(0,102,204,0.25)] transition hover:bg-[#0052A8]"
                  >
                    <span>Login to Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
