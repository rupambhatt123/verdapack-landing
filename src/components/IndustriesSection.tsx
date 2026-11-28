"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IndustriesVariantData } from "@/types/website";

export interface IndustriesSectionProps {
  data: IndustriesVariantData;
}

const photoMask =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 24%, black 50%)";

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  data,
}) => {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      id="industries"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#052e1a] via-[#0b4a2b] to-[#126a3c] py-14 sm:py-20 lg:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-32 -right-24 h-72 w-72 sm:h-[26rem] sm:w-[26rem] rounded-full bg-emerald-400/20 blur-3xl"
          animate={reduce ? undefined : { x: [0, -40, 0], y: [0, 28, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-20 h-72 w-72 sm:h-[28rem] sm:w-[28rem] rounded-full bg-lime-300/10 blur-3xl"
          animate={reduce ? undefined : { x: [0, 40, 0], y: [0, -24, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.14]"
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
          className="absolute top-0 right-0 h-36 w-60 -scale-x-100 text-white/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M0 120C60 110 120 70 170 0" />
          <path d="M0 140C70 130 140 90 200 0" />
          <path d="M0 160C80 150 160 110 230 0" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl space-y-4 text-center"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-0.5 w-8 sm:w-14 bg-lime-300" />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-lime-200 uppercase">
              {data.badge}
            </span>
            <span className="h-0.5 w-8 sm:w-14 bg-lime-300" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.15] tracking-tight">
            {data.titleMain}{" "}
            <span className="text-lime-300">{data.titleHighlight}</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-emerald-50/80">
            {data.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {data.items.map((industry, idx) => (
            <motion.article
              key={industry.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: (idx % 4) * 0.08,
                ease: "easeOut",
              }}
              className="group relative min-h-[140px] overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br from-[#F8FBF5] to-[#E3EEDF] shadow-xl shadow-black/20 transition-all duration-300 hover:shadow-2xl hover:shadow-black/30 motion-safe:hover:-translate-y-1 sm:min-h-[170px] lg:min-h-[190px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-[60%]"
                style={{ maskImage: photoMask, WebkitMaskImage: photoMask }}
              >
                <img
                  src={industry.image}
                  alt={industry.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-emerald-900/5 mix-blend-multiply" />
              </div>

              <div className="relative z-10 flex h-full max-w-[58%] flex-col justify-center gap-3 p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-tight text-emerald-950 sm:text-xl">
                  {industry.name}
                </h3>
                <span className="block h-1 w-10 rounded-full bg-amber-700/60 transition-all duration-300 group-hover:w-16 group-hover:bg-emerald-700" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};