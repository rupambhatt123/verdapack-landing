"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { FooterColumnGroup, FooterVariantData } from "@/types/website";

export interface Footer2Props {
  data: FooterVariantData;
  siteName: string;
}

const LABEL_OVERRIDES: Record<string, string> = {
  reviews: "Testimonials",
  solutions: "Our Services",
  catalog: "Our Product",
  contact: "Contact Us",
};

const formatFooterLabel = (href: string, fallbackLabel: string) => {
  const key = href.replace(/^\/?#/, "").toLowerCase();
  return LABEL_OVERRIDES[key] ?? fallbackLabel;
};

const linkClass =
  "group inline-flex items-center gap-1.5 text-emerald-100/75 transition-colors hover:text-lime-300 focus:outline-none focus-visible:text-lime-300 focus-visible:underline";

const LinkColumn: React.FC<{ column: FooterColumnGroup }> = ({ column }) => (
  <div className="min-w-0 space-y-3 sm:space-y-4">
    <div className="flex items-center gap-2">
      <span className="h-0.5 w-4 sm:w-6 bg-lime-300 shrink-0" />
      <h3 className="text-xs sm:text-sm font-bold tracking-wide text-white uppercase">
        {column.title}
      </h3>
    </div>
    <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm">
      {column.links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className={linkClass}>
            <span className="h-px w-0 bg-lime-300 transition-all duration-300 group-hover:w-3" />
            <span className="truncate">
              {formatFooterLabel(link.href, link.label)}
            </span>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer2: React.FC<Footer2Props> = ({ data, siteName }) => {
  const reduce = useReducedMotion() ?? false;
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-[#0b4a2b] to-[#052e1a] text-emerald-50">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <motion.div
          className="absolute -top-20 right-0 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-lime-300/10 blur-3xl"
          animate={reduce ? undefined : { x: [0, -24, 0], y: [0, 16, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 20% 100%, black 10%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 20% 100%, black 10%, transparent 70%)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-9 pb-7 sm:pt-12 sm:pb-9 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-10"
      >
        <div className="lg:col-span-6 min-w-0 space-y-3.5 sm:space-y-4">
          <a
            href={data.columns[0].links[0].href}
            className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
          >
            {!logoError ? (
              <img
                src={data.logo}
                alt={data.logoAlt}
                onError={() => setLogoError(true)}
                className="h-16 sm:h-20 w-auto object-contain"
              />
            ) : (
              <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-white">
                {siteName}
              </span>
            )}
          </a>

          <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-emerald-100/75">
            {data.about}
          </p>

          <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-emerald-100/85">
            <li className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime-300/15 text-lime-300">
                <MapPin size={16} />
              </span>
              <span className="truncate">{data.address}</span>
            </li>
            <li>
              <a
                href={`mailto:${data.email}`}
                className="group flex items-center gap-2.5 min-w-0 transition-colors hover:text-lime-300 focus:outline-none focus-visible:text-lime-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime-300/15 text-lime-300 transition-colors group-hover:bg-lime-300 group-hover:text-emerald-950">
                  <Mail size={16} />
                </span>
                <span className="truncate">{data.email}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${data.phone.replace(/\s+/g, "")}`}
                className="group flex items-center gap-2.5 min-w-0 transition-colors hover:text-lime-300 focus:outline-none focus-visible:text-lime-300"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime-300/15 text-lime-300 transition-colors group-hover:bg-lime-300 group-hover:text-emerald-950">
                  <Phone size={16} />
                </span>
                <span className="truncate">{data.phone}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-6 sm:gap-8">
          {data.columns.map((column) => (
            <LinkColumn key={column.title} column={column} />
          ))}
        </div>
      </motion.div>

      <div className="border-t border-white/10 px-3.5 py-3.5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-[11px] sm:text-xs text-emerald-100/65">
          <p className="truncate">{data.copyright}</p>
          <a
            href={data.columns[0].links[0].href}
            className="group inline-flex shrink-0 items-center gap-1.5 font-medium text-emerald-100/80 transition-colors hover:text-lime-300 focus:outline-none focus-visible:text-lime-300"
          >
            <span>{data.backToTopText}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-emerald-200/30 transition-colors group-hover:border-lime-300 group-hover:bg-lime-300 group-hover:text-emerald-950">
              <ArrowUp size={13} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};