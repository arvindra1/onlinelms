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
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-[#FDF0C4] via-[#FEF4D0] to-[#FCECB8] pt-32 pb-20">
      <TopLeftCornerBlob className="opacity-90" />
      <DotGrid className="absolute bottom-14 left-10 opacity-75" cols={4} rows={5} />
      <DotGrid className="absolute right-10 top-24 opacity-75" cols={4} rows={5} />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#1B1E23]/10 bg-white shadow-[0_28px_65px_rgba(27,30,35,0.1)] lg:grid-cols-12">
          {/* Left Warm Panel */}
          <div className="flex flex-col justify-between bg-[#FDF0C4]/65 p-8 sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full bg-[#1B1E23] px-3 py-1 text-xs font-bold text-[#FDF0C4]">
                Student Portal
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#1B1E23]">
                Welcome back to EduEncrafters
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#5D6169]">
                Pick up right where you left off—resume your interactive studio
                lessons, view mentor critiques, and track your cohort goals.
              </p>
            </div>

            <div className="mt-10 rounded-2xl border border-[#1B1E23]/10 bg-white/80 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {STUDENT_AVATARS.map((s) => (
                    <div
                      key={s.initials}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold"
                      style={{
                        backgroundColor: s.bg,
                        color: s.lightText ? "#FDF0C4" : "#1B1E23",
                      }}
                    >
                      {s.initials}
                    </div>
                  ))}
                </div>
                <div className="text-xs font-semibold text-[#1B1E23]">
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
                <h2 className="mt-4 text-2xl font-extrabold text-[#1B1E23]">
                  Signed in successfully
                </h2>
                <p className="mt-2 max-w-sm text-sm text-[#5D6169]">
                  Welcome back, <span className="font-semibold text-[#1B1E23]">{email}</span>. Your
                  dashboard and enrolled courses are ready.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1B1E23] px-5 py-3 text-sm font-bold text-white hover:bg-[#2F343D]"
                  >
                    <span>Go to My Courses</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-xl border border-[#1B1E23]/20 px-4 py-3 text-sm font-semibold text-[#1B1E23] hover:bg-[#FDF0C4]/50"
                  >
                    Switch Account
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-[#1B1E23]">
                  Sign in to your account
                </h2>
                <p className="mt-1.5 text-sm text-[#5D6169]">
                  New to EduEncrafters?{" "}
                  <Link
                    href="/register"
                    className="font-bold text-[#1B1E23] underline underline-offset-4"
                  >
                    Create a free account
                  </Link>
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1B1E23]"
                    >
                      Email Address
                    </label>
                    <div className="relative mt-2">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D717A]" />
                      <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full rounded-xl border border-[#1B1E23]/15 bg-[#FFFDF7] py-3 pl-10 pr-4 text-sm text-[#1B1E23] placeholder:text-[#8E929B] focus:border-[#1B1E23] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-bold uppercase tracking-wider text-[#1B1E23]"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setEmail("demo@EduEncrafters.edu")}
                        className="text-xs font-semibold text-[#5D6169] hover:text-[#1B1E23]"
                      >
                        Fill demo email
                      </button>
                    </div>
                    <div className="relative mt-2">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D717A]" />
                      <input
                        id="login-password"
                        type={showPass ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-[#1B1E23]/15 bg-[#FFFDF7] py-3 pl-10 pr-11 text-sm text-[#1B1E23] placeholder:text-[#8E929B] focus:border-[#1B1E23] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((p) => !p)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6D717A] hover:text-[#1B1E23]"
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
                    <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[#4C5058]">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="h-4 w-4 rounded border-[#1B1E23]/30 accent-[#1B1E23]"
                      />
                      Keep me signed in
                    </label>
                    <span className="font-semibold text-[#5D6169]">
                      24/7 Support available
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B1E23] py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(27,30,35,0.18)] transition hover:bg-[#2F343D]"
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
