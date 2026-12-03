"use client";

import { motion } from "motion/react";
import { EASE_SMOOTH } from "./MotionPrimitives";

export function TrustedLogos() {
  const partners = [
    {
      name: "Quantum Core XR2",
      render: (
        <div className="flex items-center gap-2.5 text-[#122442]">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#122442] text-[11px] font-extrabold tracking-tight text-white">
            QC
          </div>
          <div className="leading-none">
            <div className="text-[9px] font-bold tracking-[0.16em] text-[#4E5D75]">
              POWER
            </div>
            <div className="text-[13px] font-black tracking-tight text-[#122442]">
              XR2
            </div>
            <div className="text-[8px] font-semibold tracking-[0.18em] text-[#5B6B84]">
              MODULE
            </div>
          </div>
        </div>
      ),
    },
    {
      name: "Vertex Plus",
      render: (
        <div className="flex items-center gap-2 text-[#122442]">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L17 11H26L17 14L14 26L11 14L2 11H11L14 2Z" fill="#0066CC" />
            <circle cx="14" cy="14" r="3" fill="#FFFFFF" />
          </svg>
          <div className="leading-[1.05]">
            <div className="text-[11px] font-bold text-[#122442]">Vertex</div>
            <div className="text-[11px] font-bold text-[#122442]">Learning</div>
            <div className="text-[10px] font-semibold text-[#F66A06]">Plus</div>
          </div>
        </div>
      ),
    },
    {
      name: "Ultra Prestigious Award",
      render: (
        <div className="flex items-center gap-1 text-[#122442]">
          <svg width="86" height="40" viewBox="0 0 110 48" fill="none">
            <path
              d="M22 40C13 33 11 20 17 11M26 42C18 35 16 24 21 15"
              stroke="#122442"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M88 40C97 33 99 20 93 11M84 42C92 35 94 24 89 15"
              stroke="#122442"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <text
              x="55"
              y="18"
              textAnchor="middle"
              fill="#122442"
              fontSize="11"
              fontWeight="800"
              letterSpacing="0.5"
            >
              ULTRA
            </text>
            <text
              x="55"
              y="26"
              textAnchor="middle"
              fill="#4E5D75"
              fontSize="6"
              fontWeight="700"
              letterSpacing="0.8"
            >
              PRESTIGIOUS
            </text>
            <text
              x="55"
              y="34"
              textAnchor="middle"
              fill="#F66A06"
              fontSize="5.5"
              fontWeight="700"
            >
              ★ ★ ★ ★ ★
            </text>
            <text
              x="55"
              y="42"
              textAnchor="middle"
              fill="#122442"
              fontSize="6.5"
              fontWeight="800"
              letterSpacing="1"
            >
              WINNER
            </text>
          </svg>
        </div>
      ),
    },
    {
      name: "Ultimate Excellence Laureate",
      render: (
        <div className="flex items-center text-[#122442]">
          <svg width="78" height="44" viewBox="0 0 92 52" fill="none">
            <path
              d="M20 44C10 35 10 18 20 8M25 46C17 37 17 21 25 11"
              stroke="#0066CC"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M72 44C82 35 82 18 72 8M67 46C75 37 75 21 67 11"
              stroke="#0066CC"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="46"
              y="16"
              textAnchor="middle"
              fill="#F66A06"
              fontSize="5.5"
              fontWeight="800"
            >
              ★ ★ ★ ★ ★
            </text>
            <text
              x="46"
              y="25"
              textAnchor="middle"
              fill="#122442"
              fontSize="6.5"
              fontWeight="800"
              letterSpacing="0.5"
            >
              ULTIMATE
            </text>
            <text
              x="46"
              y="33"
              textAnchor="middle"
              fill="#4E5D75"
              fontSize="5.5"
              fontWeight="700"
            >
              EDTECH
            </text>
            <text
              x="46"
              y="42"
              textAnchor="middle"
              fill="#F66A06"
              fontSize="5.5"
              fontWeight="800"
            >
              ★ ★ ★ ★ ★
            </text>
          </svg>
        </div>
      ),
    },
    {
      name: "Verdant Guild",
      render: (
        <div className="flex items-center gap-2 text-[#122442]">
          <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
            <path
              d="M10 24V4M10 8C7 8 5 6 5 3M10 8C13 8 15 6 15 3M10 14C7 14 5 12 5 9M10 14C13 14 15 12 15 9M10 20C7 20 5 18 5 15M10 20C13 20 15 18 15 15"
              stroke="#122442"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[13px] font-semibold tracking-[0.14em] text-[#122442]">
            VERDANT
          </span>
        </div>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-5">
      {partners.map((partner, index) => (
        <motion.div
          key={partner.name}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 0.85, y: 0 }}
          whileHover={{ opacity: 1, scale: 1.04 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: index * 0.07, ease: EASE_SMOOTH }}
          className="cursor-default transition-opacity"
          title={partner.name}
        >
          {partner.render}
        </motion.div>
      ))}
    </div>
  );
}
