"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Leaf,
  PackageOpen,
  ShieldCheck,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { SolutionsVariantData } from "@/types/website";

export interface SolutionsSection2Props {
  data: SolutionsVariantData;
}

const ICON_MAP = {
  UtensilsCrossed,
  ShoppingBag,
  PackageOpen,
  Gift,
  ShieldCheck,
  Leaf,
} as const;

const photoMask =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 22%, black 48%)";

export const SolutionsSection2: React.FC<SolutionsSection2Props> = ({
  data,
}) => {
  const reduce = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeArrow, setActiveArrow] = useState<"prev" | "next" | null>(null);

  const handlePrev = () => {
    setActiveArrow("prev");
    setActiveIndex((prev) => (prev === 0 ? data.items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveArrow("next");
    setActiveIndex((prev) => (prev === data.items.length - 1 ? 0 : prev + 1));
  };

  const currentService = data.items[activeIndex];
  const CurrentIcon = ICON_MAP[currentService.icon as keyof typeof ICON_MAP];

  return (
    <section
      id="solutions"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#052e1a] via-[#0b4a2b] to-[#126a3c] py-10 sm:py-14 lg:py-16 text-white"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-24 left-1/3 h-60 w-60 sm:h-80 sm:w-80 rounded-full bg-emerald-400/20 blur-3xl"
          animate={reduce ? undefined : { x: [0, 30, 0], y: [0, 18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-16 h-60 w-60 sm:h-80 sm:w-80 rounded-full bg-lime-300/10 blur-3xl"
          animate={reduce ? undefined : { x: [0, -30, 0], y: [0, -18, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          }}
        />
        <svg
          viewBox="0 0 300 200"
          className="absolute top-0 right-0 h-28 w-48 -scale-x-100 text-white/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M0 120C60 110 120 70 170 0" />
          <path d="M0 140C70 130 140 90 200 0" />
          <path d="M0 160C80 150 160 110 230 0" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-7 sm:space-y-9">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-6 sm:w-9 bg-lime-300" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-lime-200 uppercase">
              {data.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[auto_1px_1fr] lg:gap-8">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-[1.15] tracking-tight">
              {data.titleMain}{" "}
              <span className="block text-lime-300">
                {data.titleHighlight}
              </span>
            </h2>

            <span
              aria-hidden="true"
              className="hidden h-16 w-px bg-white/25 lg:block"
            />

            <p className="max-w-lg text-sm sm:text-base leading-relaxed text-emerald-50/80">
              {data.description}
            </p>
          </div>
        </motion.div>

        {/* Phone View: Single Card Front + Prev/Next Arrows */}
        <div className="md:hidden space-y-4">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.article
                key={currentService.id}
                initial={{ opacity: 0, x: reduce ? 0 : 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -28 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="group relative min-h-[215px] overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br from-[#F8FBF5] to-[#E3EEDF] shadow-xl shadow-black/20"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-[62%]"
                  style={{ maskImage: photoMask, WebkitMaskImage: photoMask }}
                >
                  <img
                    src={currentService.image}
                    alt={currentService.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-emerald-900/5 mix-blend-multiply" />
                </div>

                <div className="relative z-10 flex h-full min-h-[215px] max-w-[56%] flex-col justify-between gap-4 p-4">
                  <CurrentIcon
                    className="h-8 w-8 text-emerald-800 shrink-0"
                    strokeWidth={1.5}
                  />
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold leading-tight text-emerald-950">
                      {currentService.title}
                    </h3>
                    <span className="block h-1 w-10 rounded-full bg-amber-700/70" />
                    <p className="text-xs leading-snug text-stone-700">
                      {currentService.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Mobile Arrow Controls + Dots */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-pressed={activeArrow === "prev"}
              aria-label={data.items[activeIndex].title}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors active:scale-95 ${
                activeArrow === "prev"
                  ? "border-lime-300 bg-lime-300 text-emerald-950"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-1.5">
              {data.items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveArrow(null);
                    setActiveIndex(idx);
                  }}
                  aria-label={item.title}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? "w-6 bg-lime-300" : "w-2 bg-white/35"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-pressed={activeArrow === "next"}
              aria-label={data.items[activeIndex].title}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors active:scale-95 ${
                activeArrow === "next"
                  ? "border-lime-300 bg-lime-300 text-emerald-950"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop View: 3-3 Two Rows Grid on Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.08,
                  ease: "easeOut",
                }}
                className="group relative min-h-[210px] lg:min-h-[220px] overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br from-[#F8FBF5] to-[#E3EEDF] shadow-lg shadow-black/20 transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/30"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-[58%]"
                  style={{ maskImage: photoMask, WebkitMaskImage: photoMask }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-emerald-900/5 mix-blend-multiply" />
                </div>

                <div className="relative z-10 flex h-full max-w-[55%] flex-col justify-between gap-4 p-5 lg:p-6">
                  <Icon
                    className="h-9 w-9 text-emerald-800 shrink-0"
                    strokeWidth={1.5}
                  />
                  <div className="space-y-2">
                    <h3 className="text-lg lg:text-xl font-bold leading-tight text-emerald-950">
                      {item.title}
                    </h3>
                    <span className="block h-1 w-10 rounded-full bg-amber-700/60 transition-all duration-300 group-hover:w-16 group-hover:bg-emerald-700" />
                    <p className="text-xs lg:text-sm leading-snug text-stone-700">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* CTA */}
        <div className="flex justify-center pt-1">
          <a
            href={data.ctaHref}
            className="group inline-flex items-center gap-2 rounded-lg bg-lime-300 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-lime-300/20 transition-all hover:bg-lime-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-200 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
          >
            {data.ctaText}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

