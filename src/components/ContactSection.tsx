"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { ContactVariantData } from "@/types/website";

export interface ContactSection2Props {
  data: ContactVariantData;
}

const CONTACT_ICONS = {
  phone: Phone,
  email: Mail,
  address: MapPin,
} as const;

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

const inputClass =
  "w-full min-w-0 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-stone-900 placeholder:text-stone-500 transition-colors focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/30";

export const ContactSection2: React.FC<ContactSection2Props> = ({ data }) => {
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [form, setForm] = useState(INITIAL_FORM);

  const supportEmail =
    data.info.find((row) => row.type === "email")?.value || "";

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedName(form.name.trim());
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#FAFCF8] via-[#F1F7EE] to-[#E3EFDF] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Static, stable background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      >
        <div className="absolute -top-20 -left-20 h-60 w-60 sm:h-72 sm:w-72 rounded-full bg-emerald-300/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage: "radial-gradient(#0b4a2b 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 85% 30%, black 10%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 85% 30%, black 10%, transparent 65%)",
          }}
        />
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-12 w-full sm:h-16"
        >
          <path
            d="M0 70C200 30 420 50 640 85C820 112 1000 100 1200 70V120H0Z"
            fill="#0b4a2b"
          />
          <path
            d="M0 52C220 14 440 34 660 70C840 98 1020 88 1200 56"
            fill="none"
            stroke="#a7d9b5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-10 items-start lg:items-center">
        {/* Left: Contact details */}
        <div className="lg:col-span-5 min-w-0 space-y-5 sm:space-y-6">
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="h-0.5 w-6 sm:w-9 bg-emerald-900" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-emerald-900 uppercase">
                {data.badge}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold leading-[1.15] tracking-tight text-stone-900">
              {data.titleMain}{" "}
              <span className="text-emerald-800">{data.titleHighlight}</span>
            </h2>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-stone-700">
              {data.description}
            </p>
          </div>

          <ul className="space-y-3 sm:space-y-3.5">
            {data.info.map(({ type, title, value, href }) => {
              const Icon = CONTACT_ICONS[type];
              const content = (
                <>
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-lime-300 shadow-sm transition-colors duration-200 group-hover:bg-lime-300 group-hover:text-emerald-950">
                    <Icon size={20} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-8 w-px shrink-0 bg-emerald-900/25"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-stone-900">
                      {title}
                    </span>
                    <span className="block text-xs sm:text-sm text-stone-700 break-words">
                      {value}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={title}>
                  {href ? (
                    <a
                      href={href}
                      className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-3">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Stable Form / Thank You Card */}
        <div className="lg:col-span-7 min-w-0 relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 rounded-2xl sm:rounded-[1.75rem] border-2 border-emerald-700/25 pointer-events-none"
          />

          <div className="relative min-h-[380px] sm:min-h-[410px] flex flex-col justify-center rounded-2xl sm:rounded-[1.75rem] border-2 border-emerald-900 bg-white p-4 sm:p-7 lg:p-8 shadow-xl shadow-emerald-950/10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-6 sm:py-10 px-2 text-center space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-900">
                  <CheckCircle2 size={30} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  {data.form.thankYouTitle}
                  {submittedName ? `, ${submittedName}` : ""}!
                </h3>
                <p className="mx-auto max-w-md text-sm sm:text-base leading-relaxed text-stone-600">
                  {data.form.thankYouDescriptionPrefix}
                  {supportEmail && (
                    <a
                      href={`mailto:${supportEmail}`}
                      className="font-semibold text-emerald-900 underline"
                    >
                      {supportEmail}
                    </a>
                  )}
                  {data.form.thankYouDescriptionSuffix}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                  >
                    {data.form.sendAnotherButtonText}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full">
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
                  {data.form.titleMain}{" "}
                  <span className="text-emerald-800">
                    {data.form.titleHighlight}
                  </span>
                </h3>
                <div className="mt-2.5 h-1 w-16 rounded-full bg-emerald-900" />

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
                  <div>
                    <label htmlFor="c-name" className="sr-only">
                      {data.form.namePlaceholder}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder={data.form.namePlaceholder}
                      value={form.name}
                      onChange={update("name")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="sr-only">
                      {data.form.emailPlaceholder}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={data.form.emailPlaceholder}
                      value={form.email}
                      onChange={update("email")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="sr-only">
                      {data.form.phonePlaceholder}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder={data.form.phonePlaceholder}
                      value={form.phone}
                      onChange={update("phone")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="sr-only">
                      {data.form.companyPlaceholder}
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      autoComplete="organization"
                      placeholder={data.form.companyPlaceholder}
                      value={form.company}
                      onChange={update("company")}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-message" className="sr-only">
                      {data.form.messagePlaceholder}
                    </label>
                    <textarea
                      id="c-message"
                      required
                      rows={4}
                      placeholder={data.form.messagePlaceholder}
                      value={form.message}
                      onChange={update("message")}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </div>

                <div className="mt-4 sm:mt-5">
                  <button
                    type="submit"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/20 transition-colors hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                  >
                    {data.form.submitButtonText}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
