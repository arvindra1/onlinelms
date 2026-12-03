"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Lock, Mail, User } from "lucide-react";
import { DotGrid, EASE_SMOOTH, TopLeftCornerBlob } from "@/components/MotionPrimitives";

const ACCOUNT_ROLES = ["Student", "Mentor", "Team"] as const;

export default function RegisterPage() {
  const [role, setRole] = useState<(typeof ACCOUNT_ROLES)[number]>("Student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registered, setRegistered] = useState(false);

  const strengthScore =
    (password.length >= 8 ? 1 : 0) +
    (/[A-Z]/.test(password) ? 1 : 0) +
    (/[0-9!@#$%^&*]/.test(password) ? 1 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 6) return;
    setRegistered(true);
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-br from-[#EAF3FD] via-[#F4F8FF] to-[#DFECFC] pt-32 pb-20">
      <TopLeftCornerBlob className="opacity-95" />
      <DotGrid className="absolute bottom-14 left-10 opacity-75" cols={4} rows={5} />
      <DotGrid className="absolute right-10 top-24 opacity-75" cols={4} rows={5} />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-[#122442]/10 bg-white shadow-[0_28px_65px_rgba(18,36,66,0.12)] lg:grid-cols-12">
          {/* Left Brand Info Panel */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#122442] via-[#15315E] to-[#0055B3] p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full bg-[#F66A06] px-3 py-1 text-xs font-bold text-white">
                Free Membership
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white">
                Start your learning journey today
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#D6E6FA]">
                Join 21,000+ learners building portfolio-ready projects with
                structured cohorts and live mentor guidance.
              </p>

              <ul className="mt-7 space-y-3 text-xs font-semibold text-[#E8F2FC]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F66A06]" />
                  <span>First 2 studio lessons free in every course</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F66A06]" />
                  <span>Weekly community workshops &amp; critiques</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F66A06]" />
                  <span>Verified certificate upon graduation</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 text-xs text-[#D6E6FA]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-white underline underline-offset-4 hover:text-[#FFB885]"
              >
                Login here
              </Link>
            </div>
          </div>

          {/* Right Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="p-8 sm:p-10 lg:col-span-7"
          >
            {registered ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-10 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#122442]">
                  Account created, {name}!
                </h2>
                <p className="mt-2 max-w-sm text-sm text-[#4E5D75]">
                  Your <span className="font-semibold text-[#122442]">{role}</span> profile
                  for <span className="font-semibold text-[#122442]">{email}</span> is ready.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0066CC] px-5 py-3 text-sm font-bold text-white hover:bg-[#0052A8]"
                  >
                    <span>Explore Courses</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-xl border border-[#122442]/20 px-4 py-3 text-sm font-semibold text-[#122442] hover:bg-[#EEF5FD]"
                  >
                    Sign In
                  </Link>
                </div>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold text-[#122442]">
                  Create your EduEncrafters account
                </h2>
                <p className="mt-1 text-sm text-[#4E5D75]">
                  Select how you plan to use the platform.
                </p>

                {/* Role selector with Motion layoutId */}
                <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-[#122442]/12 bg-[#F7FAFE] p-1">
                  {ACCOUNT_ROLES.map((item) => {
                    const selected = role === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRole(item)}
                        className={`relative rounded-lg py-2 text-xs font-bold transition-colors ${selected ? "text-white" : "text-[#4E5D75] hover:text-[#0066CC]"
                          }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="register-role-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-lg bg-[#0066CC]"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="reg-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#122442]"
                    >
                      Full Name
                    </label>
                    <div className="relative mt-1.5">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B84]" />
                      <input
                        id="reg-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Rivera"
                        className="w-full rounded-xl border border-[#122442]/15 bg-[#F7FAFE] py-3 pl-10 pr-4 text-sm text-[#122442] placeholder:text-[#7E8CA3] focus:border-[#0066CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066CC]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#122442]"
                    >
                      Email Address
                    </label>
                    <div className="relative mt-1.5">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B84]" />
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="w-full rounded-xl border border-[#122442]/15 bg-[#F7FAFE] py-3 pl-10 pr-4 text-sm text-[#122442] placeholder:text-[#7E8CA3] focus:border-[#0066CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066CC]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-password"
                      className="block text-xs font-bold uppercase tracking-wider text-[#122442]"
                    >
                      Password (min. 6 chars)
                    </label>
                    <div className="relative mt-1.5">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B84]" />
                      <input
                        id="reg-password"
                        type="password"
                        minLength={6}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a strong password"
                        className="w-full rounded-xl border border-[#122442]/15 bg-[#F7FAFE] py-3 pl-10 pr-4 text-sm text-[#122442] placeholder:text-[#7E8CA3] focus:border-[#0066CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066CC]/15"
                      />
                    </div>
                    {password.length > 0 && (
                      <div className="mt-2 flex items-center gap-1.5">
                        {[1, 2, 3].map((step) => (
                          <div
                            key={step}
                            className={`h-1.5 flex-1 rounded-full transition-colors ${strengthScore >= step
                              ? strengthScore === 3
                                ? "bg-emerald-600"
                                : "bg-[#0066CC]"
                              : "bg-[#122442]/12"
                              }`}
                          />
                        ))}
                        <span className="ml-2 text-[11px] font-semibold text-[#4E5D75]">
                          {strengthScore === 3
                            ? "Strong"
                            : strengthScore === 2
                              ? "Good"
                              : "Fair"}
                        </span>
                      </div>
                    )}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0066CC] py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(0,102,204,0.25)] transition hover:bg-[#0052A8]"
                  >
                    <span>Create {role} Account</span>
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
