import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md";
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const width = size === "sm" ? 142 : 172;
  const height = size === "sm" ? 45 : 55;

  return (
    <Link
      href="/"
      className={`group inline-flex items-center select-none ${className}`}
      aria-label="EduEncrafters Home"
    >
      <Image
        loading="eager"
        src="/logo.png"
        width={width}
        height={height}
        alt="EduEncrafters — Learn | Build | Grow | Together"
        className="h-auto w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </Link>
  );
}
