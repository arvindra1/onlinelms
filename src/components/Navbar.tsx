"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LogIn, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { EASE_SMOOTH } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Courses", href: "/courses" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#122442]/8 bg-white/92 backdrop-blur-md shadow-[0_6px_24px_rgba(18,36,66,0.06)]"
          : isHome
            ? "bg-transparent"
            : "border-b border-[#122442]/8 bg-[#EEF5FD]/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Left cluster: Logo + primary navigation */}
        <div className="flex items-center gap-10 lg:gap-12">
          <Logo />

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1.5 text-[14.5px] font-medium transition-colors ${
                    active
                      ? "font-semibold text-[#0066CC]"
                      : "text-[#3E4F69] hover:text-[#0066CC]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#0066CC] to-[#F66A06]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right cluster: Register + Login button */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/register"
            className={`text-[14.5px] font-medium transition-colors ${
              pathname === "/register"
                ? "font-semibold text-[#0066CC] underline underline-offset-4"
                : "text-[#3E4F69] hover:text-[#0066CC]"
            }`}
          >
            Register
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-lg border border-[#0066CC]/35 bg-white/80 px-4 py-2 text-[14px] font-semibold text-[#0066CC] shadow-xs transition-all duration-200 hover:border-[#0066CC] hover:bg-[#0066CC] hover:text-white active:scale-[0.98]"
          >
            <LogIn className="h-4 w-4" />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#122442]/15 bg-white/80 text-[#122442] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="overflow-hidden border-t border-[#122442]/10 bg-white/95 backdrop-blur-md md:hidden"
          >
            <div className="space-y-1 px-6 py-5">
              {NAV_LINKS.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium transition ${
                      active
                        ? "bg-[#E8F2FC] font-semibold text-[#0066CC]"
                        : "text-[#3E4F69] hover:bg-[#EEF5FD] hover:text-[#122442]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-4 flex items-center gap-3 border-t border-[#122442]/10 pt-4">
                <Link
                  href="/register"
                  className="flex-1 rounded-lg border border-[#122442]/20 py-2.5 text-center text-sm font-semibold text-[#122442] hover:bg-[#EEF5FD]"
                >
                  Register
                </Link>
                <Link
                  href="/login"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0066CC] py-2.5 text-sm font-semibold text-white hover:bg-[#0052A8]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
