import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md";
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? 24 : 28;
  const textSize = size === "sm" ? "text-[17px]" : "text-[19px]";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="EduEncrafters Home"
    >
      {/* <svg
        width={iconSize + 6}
        height={iconSize}
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        <circle cx="13" cy="14" r="11" fill="#1B1E23" />
        <circle
          cx="22"
          cy="14"
          r="9.5"
          stroke="#1B1E23"
          strokeWidth="1.5"
          strokeOpacity="0.65"
          fill="none"
        />
      </svg>
      <span
        className={`${textSize} font-bold tracking-tight text-[#1B1E23]`}
      >
        EduEncrafters
      </span> */}
      <Image loading="eager" src={"/logo.png"} width={150} height={150} alt="" />
    </Link>
  );
}
