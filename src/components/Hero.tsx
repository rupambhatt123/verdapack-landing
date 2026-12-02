"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroVariantData } from "@/types/website";

export interface HeroProps {
  data: HeroVariantData;
}

const fadeMask =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 22%, black 45%)";

export const Hero: React.FC<HeroProps> = ({ data }) => {
  const reduce = useReducedMotion() ?? false;

  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rawHref = data.primaryCta?.href?.trim();
    if (!rawHref) return;

    const hashIndex = rawHref.indexOf("#");
    if (hashIndex !== -1) {
      e.preventDefault();
      const targetId = rawHref.slice(hashIndex + 1);
      const targetEl =
        document.getElementById(targetId) ||
        document.querySelector(`[data-section="${targetId}"]`);

      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }
      window.location.hash = targetId;
      return;
    }

    e.preventDefault();
    window.location.assign(rawHref);
  };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAFCF8] via-[#F1F7EE] to-[#E3EFDF] min-h-[560px] sm:min-h-[640px] lg:min-h-[720px] flex items-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 -z-10 pointer-events-none w-full lg:w-[68%] opacity-30 lg:opacity-100"
        style={{ maskImage: fadeMask, WebkitMaskImage: fadeMask }}
      >
        <motion.img
          src={data.mainImage}
          alt={data.mainImageAlt}
          className="h-full w-full object-cover object-center"
          animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-emerald-900/10 mix-blend-multiply" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-300/25 blur-3xl"
          animate={reduce ? undefined : { x: [0, 30, 0], y: [0, 24, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <svg
          viewBox="0 0 300 200"
          className="absolute top-0 left-0 h-44 w-72 text-emerald-800/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M0 120C60 110 120 70 170 0" />
          <path d="M0 140C70 130 140 90 200 0" />
          <path d="M0 160C80 150 160 110 230 0" />
        </svg>

        <motion.svg
          viewBox="0 0 64 64"
          className="absolute top-[14%] left-[48%] hidden h-10 w-10 text-emerald-600/25 md:block"
          animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M32 4C14 14 6 32 12 52c20 4 40-8 44-30C56 14 46 6 32 4Z"
            fill="currentColor"
          />
        </motion.svg>

        <motion.svg
          viewBox="0 0 800 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-20 w-full sm:h-24 lg:w-[58%]"
          animate={reduce ? undefined : { x: [0, -14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M-20 70C120 40 280 60 420 95C500 112 580 118 640 120H-20Z"
            fill="#0b4a2b"
          />
          <path
            d="M-20 52C130 24 300 44 450 84C530 104 610 112 700 116"
            fill="none"
            stroke="#a7d9b5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-xl lg:max-w-2xl min-w-0 space-y-6 sm:space-y-7"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="h-0.5 w-9 sm:w-12 bg-emerald-900" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-emerald-900 uppercase">
              {data.badge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-stone-900 break-words">
            {data.titleMain}{" "}
            <span className="block text-emerald-800">
              {data.titleHighlight}
            </span>
          </h1>

          <div className="border-l-[3px] border-amber-700/60 pl-4 py-1.5">
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-stone-700">
              {data.description}
            </p>
          </div>

          <div className="relative z-30 flex flex-wrap items-center gap-4 pt-2">
            <a
              href={data.primaryCta.href}
              onClick={handlePrimaryClick}
              className="group relative z-30 pointer-events-auto inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              {data.primaryCta.label}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={data.secondaryCta.href}
              className="relative z-30 pointer-events-auto inline-flex items-center justify-center rounded-lg border border-emerald-900/30 bg-white/75 px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-emerald-900 backdrop-blur transition-all hover:border-emerald-900 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              {data.secondaryCta.label}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

