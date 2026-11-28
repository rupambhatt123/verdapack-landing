"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CatalogVariantData } from "@/types/website";

export interface CatalogCarousel2Props {
  data: CatalogVariantData;
}

export const CatalogCarousel2: React.FC<CatalogCarousel2Props> = ({ data }) => {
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

  const currentProduct = data.items[activeIndex];

  return (
    <section
      id="catalog"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAFCF8] via-[#F1F7EE] to-[#E3EFDF] py-10 sm:py-14 lg:py-16"
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-20 -left-20 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-emerald-300/25 blur-3xl"
          animate={reduce ? undefined : { x: [0, 24, 0], y: [0, 18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: "radial-gradient(#0b4a2b 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 50% 0%, black 10%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 50% 0%, black 10%, transparent 65%)",
          }}
        />
        <svg
          viewBox="0 0 300 200"
          className="absolute top-0 right-0 h-28 w-48 -scale-x-100 text-emerald-800/15"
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
        {/* Centered heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-3xl space-y-2.5 text-center"
        >
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
            <span className="h-0.5 w-6 sm:w-10 bg-emerald-900" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-emerald-900 uppercase">
              {data.badge}
            </span>
            <span className="h-0.5 w-6 sm:w-10 bg-emerald-900" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-[1.15] tracking-tight text-stone-900">
            {data.titleMain}{" "}
            <span className="text-emerald-800">{data.titleHighlight}</span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-stone-700">
            {data.description}
          </p>
        </motion.div>

        {/* Phone View: Single Card Front + Prev/Next Arrows */}
        <div className="sm:hidden space-y-3.5">
          <div className="mx-auto max-w-xs">
            <AnimatePresence mode="wait">
              <motion.article
                key={currentProduct.id}
                initial={{ opacity: 0, x: reduce ? 0 : 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -24 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="overflow-hidden rounded-xl border border-emerald-900/10 bg-white shadow-md shadow-emerald-950/5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-50">
                  <img
                    src={currentProduct.imageUrl}
                    alt={currentProduct.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col items-center gap-2 px-3.5 pb-4 pt-3 text-center">
                  <h3 className="text-base font-bold leading-snug text-stone-900">
                    {currentProduct.name}
                  </h3>
                  <span className="block h-0.5 w-9 rounded-full bg-emerald-800" />
                  <p className="text-xs leading-snug text-stone-600">
                    {currentProduct.detail}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-5">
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

        {/* Tablet & Desktop View: Compact Cards Row */}
        <div className="hidden sm:flex flex-wrap justify-center gap-4 lg:gap-5">
          {data.items.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
              className="group w-[calc(33.333%-0.75rem)] lg:w-[calc(20%-1rem)] overflow-hidden rounded-xl border border-emerald-900/10 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:border-emerald-700/40 hover:shadow-xl hover:shadow-emerald-950/10 motion-safe:hover:-translate-y-1"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-emerald-50">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col items-center gap-2 px-3 pb-4 pt-3 text-center">
                <h3 className="text-sm lg:text-base font-bold leading-snug text-stone-900">
                  {product.name}
                </h3>
                <span className="block h-0.5 w-9 rounded-full bg-emerald-800 transition-all duration-300 group-hover:w-14 group-hover:bg-lime-500" />
                <p className="text-xs leading-snug text-stone-600">
                  {product.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center pt-0.5">
          <a
            href={data.ctaHref}
            className="group inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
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

