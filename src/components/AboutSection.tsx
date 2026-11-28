"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, animate, useInView, useReducedMotion } from "framer-motion";
import {
  Layers,
  Leaf,
  Package,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AboutVariantData } from "@/types/website";

export interface AboutSection2Props {
  data: AboutVariantData;
}

const ICON_MAP = {
  Package,
  ShieldCheck,
  Leaf,
  Settings,
  Layers,
  Users,
} as const;

const CountUp: React.FC<{ to: number; suffix: string; reduce: boolean }> = ({
  to,
  suffix,
  reduce,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

export const AboutSection2: React.FC<AboutSection2Props> = ({ data }) => {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#F6FAF4] to-[#EAF3E6] py-10 sm:py-14 lg:py-16"
    >
      {/* Subtle background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-20 -right-20 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-emerald-300/20 blur-3xl"
          animate={reduce ? undefined : { x: [0, -20, 0], y: [0, 16, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: "radial-gradient(#0b4a2b 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 20% 30%, black 10%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 20% 30%, black 10%, transparent 65%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-10 items-center">
          {/* Left: text + features */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-6 sm:w-9 bg-emerald-900" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-emerald-900 uppercase">
                {data.badge}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-[1.15] tracking-tight text-stone-900">
              {data.title}{" "}
              <span className="block text-emerald-800">
                {data.titleHighlight}
              </span>
            </h2>

            <div className="border-l-2 border-amber-700/70 pl-3.5 py-0.5">
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-stone-700">
                {data.description}
              </p>
            </div>

            {/* Compact 2-column feature grid on phone & desktop */}
            <ul className="relative grid grid-cols-2 gap-x-3 sm:gap-x-8 gap-y-2.5 sm:gap-y-3.5 pt-1">
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-0.5 bottom-0.5 hidden w-px -translate-x-1/2 bg-emerald-900/15 sm:block"
              />
              {data.features.map(({ icon, label }, idx) => {
                const Icon = ICON_MAP[icon as keyof typeof ICON_MAP];
                return (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.7 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="group flex items-center gap-2 sm:gap-3 min-w-0 text-stone-800"
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.6}
                      className="sm:w-6 sm:h-6 shrink-0 text-emerald-800 transition-transform duration-300 motion-safe:group-hover:scale-110"
                    />
                    <span className="text-xs sm:text-sm md:text-[15px] font-medium leading-snug">
                      {label}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Right: compact photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5 min-w-0 relative pr-2 pb-2 sm:pr-3.5 sm:pb-3.5"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-[88%] w-[88%] rounded-2xl bg-emerald-200/70"
            />
            <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[5/4] overflow-hidden rounded-2xl border border-white/80 bg-emerald-100 shadow-xl shadow-emerald-950/15">
              <motion.img
                src={data.image}
                alt={data.imageAlt}
                className="h-full w-full object-cover"
                animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/25 via-transparent to-emerald-700/10" />
            </div>
          </motion.div>
        </div>

        {/* Compact single-row stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#052e1a] via-[#0b4a2b] to-[#126a3c] px-2.5 py-4 sm:px-6 sm:py-6 shadow-xl shadow-emerald-950/20"
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="absolute -right-5 -top-5 h-24 w-24 sm:h-32 sm:w-32 text-lime-300/10"
            animate={reduce ? undefined : { rotate: [0, 6, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M32 4C14 14 6 32 12 52c20 4 40-8 44-30C56 14 46 6 32 4Z"
              fill="currentColor"
            />
          </motion.svg>

          <dl className="relative grid grid-cols-3 divide-x divide-white/15 text-center">
            {data.stats.map((stat) => (
              <div key={stat.label} className="px-1 sm:px-4 min-w-0">
                <dd className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-lime-300 tabular-nums">
                  <CountUp to={stat.to} suffix={stat.suffix} reduce={reduce} />
                </dd>
                <dt className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs lg:text-sm leading-tight font-medium text-emerald-50/85">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
};