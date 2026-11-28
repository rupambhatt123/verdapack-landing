"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { HeaderVariantData } from "@/types/website";

export interface Navbar3Props {
  data: HeaderVariantData;
}

const LABEL_OVERRIDES: Record<string, string> = {
  solutions: "Our Services",
  catalog: "Our Product",
};

export default function Navbar3({ data }: Navbar3Props) {
  const pathname = usePathname();
  const reduce = useReducedMotion() ?? false;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");

  const ctaId = data.ctaButton.path.replace(/^\/?#/, "");
  const sectionIds = [
    ...data.navLinks.map((l) => l.path.replace(/^\/?#/, "")),
    ctaId,
  ];
  const [activeId, setActiveId] = useState(sectionIds[0]);
  const { scrollYProgress } = useScroll();

  const formatLabel = (path: string, fallbackTitle: string) => {
    const key = path.replace(/^\/?#/, "").toLowerCase();
    return LABEL_OVERRIDES[key] ?? fallbackTitle;
  };

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash.replace(/^#/, ""));
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionIds]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isContactActive =
    pathname === "/contact" ||
    pathname.endsWith("/contact") ||
    hash === ctaId ||
    activeId === ctaId;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-emerald-900/10 bg-white/95 shadow-lg shadow-emerald-950/5"
          : "border-emerald-900/5 bg-white/90"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-3 sm:gap-4">
        {/* Logo */}
        <a
          href={data.navLinks[0].path}
          onClick={() => setHash("")}
          className="inline-flex min-w-0 shrink items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
        >
          {!logoError ? (
            <img
              src={data.logo}
              alt={data.logoAlt}
              onError={() => setLogoError(true)}
              className="h-16 sm:h-20 w-auto object-contain"
            />
          ) : (
            <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-emerald-950 truncate">
              {data.logoAlt}
            </span>
          )}
        </a>

        {/* Desktop links */}
        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {data.navLinks.map((item) => {
            const itemId = item.path.replace(/^\/?#/, "");
            const isActive = !isContactActive && activeId === itemId;
            const label = formatLabel(item.path, item.title);

            return (
              <a
                key={item.title}
                href={item.path}
                onClick={() => setHash("")}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 text-base xl:text-[17px] whitespace-nowrap transition-colors focus:outline-none focus-visible:text-emerald-700 ${
                  isActive
                    ? "font-semibold text-emerald-950"
                    : "font-medium text-stone-700 hover:text-emerald-800"
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 500, damping: 40 }
                    }
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-emerald-700 to-lime-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block shrink-0">
          <a
            href={data.ctaButton.path}
            onClick={() => setHash(ctaId)}
            aria-current={isContactActive ? "page" : undefined}
            className={`group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold whitespace-nowrap shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 ${
              isContactActive
                ? "bg-lime-300 text-emerald-950 ring-2 ring-emerald-900 shadow-lime-300/30"
                : "bg-emerald-900 text-white shadow-emerald-900/20 hover:bg-emerald-800"
            }`}
          >
            {data.ctaButton.text}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="lg:hidden shrink-0 rounded-xl p-2.5 text-emerald-950 transition-colors hover:bg-emerald-50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          aria-label="Menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
            className="lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-emerald-900/10 bg-white/98 backdrop-blur-md"
          >
            <nav aria-label="Mobile" className="px-4 pt-3 pb-6 space-y-1.5">
              {data.navLinks.map((item) => {
                const itemId = item.path.replace(/^\/?#/, "");
                const isActive = !isContactActive && activeId === itemId;
                const label = formatLabel(item.path, item.title);

                return (
                  <a
                    key={item.title}
                    href={item.path}
                    onClick={() => {
                      setHash("");
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-3.5 text-lg transition-colors ${
                      isActive
                        ? "bg-emerald-50 font-semibold text-emerald-950"
                        : "font-medium text-stone-800 hover:bg-emerald-50 hover:text-emerald-950"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                        isActive ? "bg-emerald-700" : "bg-emerald-900/20"
                      }`}
                    />
                    <span className="truncate">{label}</span>
                  </a>
                );
              })}
              <a
                href={data.ctaButton.path}
                onClick={() => {
                  setHash(ctaId);
                  setMobileOpen(false);
                }}
                aria-current={isContactActive ? "page" : undefined}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-lg font-semibold shadow-md transition-colors ${
                  isContactActive
                    ? "bg-lime-300 text-emerald-950 ring-2 ring-emerald-900"
                    : "bg-emerald-900 text-white shadow-emerald-900/20 hover:bg-emerald-800"
                }`}
              >
                {data.ctaButton.text}
                <ArrowRight size={20} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-emerald-700 via-emerald-500 to-lime-400"
      />
    </header>
  );
}