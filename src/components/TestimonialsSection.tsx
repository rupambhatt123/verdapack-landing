"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TestimonialsVariantData } from "@/types/website";

export interface TestimonialsSection2Props {
  data: TestimonialsVariantData;
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const TestimonialsSection2: React.FC<TestimonialsSection2Props> = ({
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

  const firstItem = data.items[activeIndex];
  const secondItem = data.items[(activeIndex + 1) % data.items.length];

  return (
    <section
      id="reviews"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAFCF8] via-[#F1F7EE] to-[#E3EFDF] py-10 sm:py-14 lg:py-16"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-20 -right-20 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-emerald-300/25 blur-3xl"
          animate={reduce ? undefined : { x: [0, -24, 0], y: [0, 18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: "radial-gradient(#0b4a2b 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 15% 80%, black 10%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 15% 80%, black 10%, transparent 65%)",
          }}
        />
        <motion.svg
          viewBox="0 0 64 64"
          className="absolute bottom-[10%] right-[6%] hidden h-12 w-12 text-emerald-600/20 md:block"
          animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M32 4C14 14 6 32 12 52c20 4 40-8 44-30C56 14 46 6 32 4Z"
            fill="currentColor"
          />
        </motion.svg>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-7 sm:space-y-9">
        {/* Heading + Desktop Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-2xl space-y-2.5"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-0.5 w-6 sm:w-9 bg-emerald-900" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-emerald-900 uppercase">
                {data.badge}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-[1.15] tracking-tight text-stone-900">
              {data.titleMain}{" "}
              <span className="block text-emerald-800">
                {data.titleHighlight}
              </span>
            </h2>
            <p className="text-sm text-stone-600">{data.description}</p>
          </motion.div>

          {/* Desktop / Tablet Arrows */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-pressed={activeArrow === "prev"}
              aria-label={data.items[activeIndex].name}
              className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-colors active:scale-95 ${
                activeArrow === "prev"
                  ? "border-emerald-900 bg-emerald-900 text-white"
                  : "border-emerald-900/20 bg-white text-emerald-950 hover:bg-emerald-50"
              }`}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-pressed={activeArrow === "next"}
              aria-label={data.items[activeIndex].name}
              className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-colors active:scale-95 ${
                activeArrow === "next"
                  ? "border-emerald-900 bg-emerald-900 text-white"
                  : "border-emerald-900/20 bg-white text-emerald-950 hover:bg-emerald-50"
              }`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Phone View: 1 Card Front + Arrows */}
        <div className="md:hidden space-y-3.5">
          <AnimatePresence mode="wait">
            <motion.figure
              key={firstItem.id}
              initial={{ opacity: 0, x: reduce ? 0 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduce ? 0 : -24 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative overflow-hidden rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-md shadow-emerald-950/5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-700 to-lime-400"
              />

              <div className="relative space-y-3.5 pl-1">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-900 text-lime-300">
                  <Quote size={16} />
                </div>

                <blockquote className="text-sm leading-relaxed text-stone-800">
                  “{firstItem.quote}”
                </blockquote>

                <figcaption className="flex items-center gap-3 border-t border-emerald-900/10 pt-3">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-700 to-emerald-950 text-xs font-bold text-lime-200"
                  >
                    {initials(firstItem.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-emerald-950 truncate">
                      {firstItem.name}
                    </div>
                    <div className="text-xs text-stone-600 truncate">
                      {firstItem.location}
                    </div>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-pressed={activeArrow === "prev"}
              aria-label={data.items[activeIndex].name}
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-colors active:scale-95 ${
                activeArrow === "prev"
                  ? "border-emerald-900 bg-emerald-900 text-white"
                  : "border-emerald-900/20 bg-white text-emerald-950 hover:bg-emerald-50"
              }`}
            >
              <ChevronLeft size={18} />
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
                  aria-label={item.name}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? "w-5 bg-emerald-900" : "w-2 bg-emerald-900/25"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-pressed={activeArrow === "next"}
              aria-label={data.items[activeIndex].name}
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-colors active:scale-95 ${
                activeArrow === "next"
                  ? "border-emerald-900 bg-emerald-900 text-white"
                  : "border-emerald-900/20 bg-white text-emerald-950 hover:bg-emerald-50"
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop View: 2 Cards Visible + Slide With Arrows */}
        <div className="hidden md:block space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${firstItem.id}-${secondItem.id}`}
              initial={{ opacity: 0, x: reduce ? 0 : 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduce ? 0 : -28 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="grid md:grid-cols-2 gap-5 lg:gap-6"
            >
              {[firstItem, secondItem].map((item) => (
                <figure
                  key={item.id}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-900/10 bg-white p-5 lg:p-6 shadow-md shadow-emerald-950/5 transition-colors duration-300 hover:border-emerald-700/40"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-emerald-700 to-lime-400"
                  />

                  <Quote
                    aria-hidden="true"
                    className="absolute -right-3 -top-3 h-24 w-24 text-emerald-900/[0.05]"
                  />

                  <div className="relative space-y-4 pl-1">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-900 text-lime-300">
                      <Quote size={17} />
                    </div>

                    <blockquote className="text-sm lg:text-base leading-relaxed text-stone-800">
                      “{item.quote}”
                    </blockquote>

                    <figcaption className="flex items-center gap-3 border-t border-emerald-900/10 pt-3.5">
                      <div
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-700 to-emerald-950 text-xs font-bold text-lime-200"
                      >
                        {initials(item.name)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-emerald-950">
                          {item.name}
                        </div>
                        <div className="text-xs text-stone-600">
                          {item.location}
                        </div>
                      </div>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Desktop Slide Dots */}
          <div className="flex items-center justify-center gap-2">
            {data.items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveArrow(null);
                  setActiveIndex(idx);
                }}
                aria-label={item.name}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex ? "w-6 bg-emerald-900" : "w-2 bg-emerald-900/25"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

