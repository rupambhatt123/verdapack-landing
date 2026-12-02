"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { HeaderVariantData } from "@/types/website";

export interface Navbar2Props {
  data: HeaderVariantData;
}

const SECTION_ALIASES: Record<string, string[]> = {
  services: ["services", "solutions"],
  solutions: ["services", "solutions"],
  products: ["products", "catalog"],
  catalog: ["products", "catalog"],
  testimonials: ["testimonials", "reviews"],
  reviews: ["testimonials", "reviews"],
};

export default function Navbar2({ data }: Navbar2Props) {
  const reduce = useReducedMotion() ?? false;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollLockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isProgrammaticScroll = useRef(false);

  const ctaId = data.ctaButton.path.slice(1);
  const sectionIds = useMemo(
    () => [...data.navLinks.map((l) => l.path.slice(1)), ctaId],
    [data.navLinks, ctaId]
  );
  const [activeId, setActiveId] = useState(sectionIds[0]);
  const { scrollYProgress } = useScroll();

  const resolveElementById = (id: string): HTMLElement | null => {
    const candidates = SECTION_ALIASES[id] ?? [id];
    for (const candidate of candidates) {
      const el = document.getElementById(candidate);
      if (el) return el;
    }
    return null;
  };

  const updateActiveSectionFromScroll = () => {
    if (isProgrammaticScroll.current) return;

    const headerEl = document.querySelector("header");
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 80;
    const triggerOffset = headerHeight + 36;

    let currentId = sectionIds[0];

    for (const id of sectionIds) {
      const el = resolveElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top;
      if (top <= triggerOffset) {
        currentId = id;
      }
    }

    setActiveId(currentId);
  };

  const lockActiveId = (id: string) => {
    setActiveId(id);
    isProgrammaticScroll.current = true;
    if (scrollLockTimer.current) clearTimeout(scrollLockTimer.current);
    scrollLockTimer.current = setTimeout(() => {
      isProgrammaticScroll.current = false;
      updateActiveSectionFromScroll();
    }, 1100);
  };

  const scrollToSectionTop = (targetEl: HTMLElement) => {
    const headerEl = document.querySelector("header");
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 80;
    const targetTop =
      targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    closeMobile = false
  ) => {
    const id = path.replace(/^#/, "");
    const targetEl = resolveElementById(id);

    lockActiveId(id);

    if (targetEl) {
      e.preventDefault();
      window.history.pushState(null, "", `#${id}`);

      if (closeMobile) {
        setMobileOpen(false);
        setTimeout(() => {
          requestAnimationFrame(() => {
            scrollToSectionTop(targetEl);
          });
        }, 120);
      } else {
        scrollToSectionTop(targetEl);
      }
      return;
    }

    if (closeMobile) {
      setMobileOpen(false);
    }
  };

  useEffect(() => {
    return () => {
      if (scrollLockTimer.current) clearTimeout(scrollLockTimer.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      updateActiveSectionFromScroll();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateActiveSectionFromScroll, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateActiveSectionFromScroll);
    };
  }, [sectionIds]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isContactActive = activeId === ctaId;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-emerald-900/10 bg-white/95 shadow-lg shadow-emerald-950/5"
          : "border-emerald-900/5 bg-white/90"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between gap-3 sm:gap-4">
        <a
          href={data.navLinks[0].path}
          onClick={(e) => handleNavClick(e, data.navLinks[0].path, false)}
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

        <nav
          aria-label="Main"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {data.navLinks.map((item) => {
            const itemId = item.path.slice(1);
            const isActive =
              !isContactActive &&
              (SECTION_ALIASES[itemId] ?? [itemId]).some((alias) =>
                (SECTION_ALIASES[activeId] ?? [activeId]).includes(alias)
              );
            return (
              <a
                key={item.title}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path, false)}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 text-base xl:text-[17px] whitespace-nowrap transition-colors focus:outline-none focus-visible:text-emerald-700 ${
                  isActive
                    ? "font-semibold text-emerald-950"
                    : "font-medium text-stone-700 hover:text-emerald-800"
                }`}
              >
                {item.title}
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

        <div className="hidden lg:block shrink-0">
          <a
            href={data.ctaButton.path}
            onClick={(e) => handleNavClick(e, data.ctaButton.path, false)}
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

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.15, ease: "easeOut" }}
            className="lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-emerald-900/10 bg-white/98 backdrop-blur-md"
          >
            <nav aria-label="Mobile" className="px-4 pt-3 pb-6 space-y-1.5">
              {data.navLinks.map((item) => {
                const itemId = item.path.slice(1);
                const isActive =
                  !isContactActive &&
                  (SECTION_ALIASES[itemId] ?? [itemId]).some((alias) =>
                    (SECTION_ALIASES[activeId] ?? [activeId]).includes(alias)
                  );
                return (
                  <a
                    key={item.title}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path, true)}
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
                    <span className="truncate">{item.title}</span>
                  </a>
                );
              })}
              <a
                href={data.ctaButton.path}
                onClick={(e) => handleNavClick(e, data.ctaButton.path, true)}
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

      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-emerald-700 via-emerald-500 to-lime-400"
      />
    </header>
  );
}

